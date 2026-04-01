import React, { useState, useRef, useEffect, DragEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { UploadCloud, FileVideo, Loader2, ArrowRight } from 'lucide-react';
import { extractAudioFromVideo } from '../lib/audioExtractor';
import './Dashboard.css';

export const Dashboard = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const workerRef = useRef<Worker | null>(null);
  
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [projectName, setProjectName] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('Initializing...');

  useEffect(() => {
    // Initialize standard Web Worker for Whisper
    workerRef.current = new Worker(new URL('../workers/whisper.worker.ts', import.meta.url), { type: 'module' });
    
    workerRef.current.onmessage = (e) => {
      const data = e.data;
      if (data.status === 'progress' && data.data && data.data.progress) {
        setProgress(data.data.progress);
        setStatusText(`Loading AI Model... ${Math.round(data.data.progress)}%`);
      } else if (data.status === 'transcribing') {
        setProgress(100);
        setStatusText('Transcribing Audio... (Running Whisper locally)');
      } else if (data.status === 'complete') {
        console.log('Transcription result:', data.result);
        
        // Persist local draft
        localStorage.setItem('video_project_draft', JSON.stringify({
          name: projectName,
          transcript: data.result.text,
          chunks: data.result.chunks,
          createdAt: new Date().toISOString()
        }));
        
        // Provide enough time to let the user see completion
        setStatusText('Transcription Complete! Opening Workspace.');
        setTimeout(() => {
          const projectId = Math.random().toString(36).substring(2, 10);
          navigate(`/editor/${projectId}`);
        }, 1000);

      } else if (data.status === 'error') {
        alert("Transcription failed: " + data.error);
        setIsUploading(false);
      }
    };

    return () => {
      workerRef.current?.terminate();
    };
  }, [projectName, navigate]);

  const handleDrag = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFileSelect(e.target.files[0]);
    }
  };

  const handleFileSelect = (selectedFile: File) => {
    if (selectedFile.type.startsWith('video/')) {
      setFile(selectedFile);
      if (!projectName) {
        setProjectName(selectedFile.name.replace(/\.[^/.]+$/, ""));
      }
    } else {
      alert("Please upload a valid continuous video file.");
    }
  };

  const startUploadAndTranscribe = async () => {
    if (!file) return;
    setIsUploading(true);
    setStatusText('Extracting Audio Track (Web Audio API)...');
    setProgress(0);
    
    try {
      const audioData = await extractAudioFromVideo(file);
      
      setStatusText('Loading AI Transcription Engine...');
      workerRef.current?.postMessage({
        type: 'transcribe',
        audioData: audioData
      });
    } catch (err: any) {
       alert("Failed to process video: " + err.message);
       setIsUploading(false);
    }
  };

  return (
    <div className="dashboard-layout">
      {/* Mini Header */}
      <header className="dashboard-header">
        <div className="dash-logo">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 12L10 6L16 12L10 18L4 12Z" fill="white" />
            <path d="M10 6L16 0L22 6L16 12L10 6Z" fill="var(--primary)" />
          </svg>
          <span>VIDEOAI STUDIO</span>
        </div>
        <div className="dash-avatar">
          <span>JD</span>
        </div>
      </header>

      <div className="dashboard-content">
        <div className="setup-container">
          <h1 className="setup-title">Start a New Project</h1>
          <p className="setup-subtitle">Upload your raw footage. Our AI will help you transcribe, trim, and enhance it instantly.</p>

          {!isUploading ? (
            <div className="setup-form">
              <div className="input-group">
                <label>Project Name</label>
                <input 
                  type="text" 
                  value={projectName} 
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="e.g. Summer Vlog 2024" 
                  className="project-input"
                />
              </div>

              {!file ? (
                <div 
                  className={`drop-zone ${dragActive ? 'drag-active' : ''}`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <input 
                    ref={fileInputRef}
                    type="file" 
                    accept="video/*" 
                    onChange={handleChange} 
                    className="hidden-input"
                  />
                  <div className="drop-icon-wrapper">
                    <UploadCloud size={48} strokeWidth={1.5} />
                  </div>
                  <h3>Drag & drop your video here</h3>
                  <p>Supports MP4, MOV, WebM (Any aspect ratio)</p>
                  <button className="browse-btn">Browse Files</button>
                </div>
              ) : (
                <div className="file-selected-card">
                  <div className="file-info">
                    <div className="file-icon">
                      <FileVideo size={32} color="var(--primary)" />
                    </div>
                    <div className="file-details">
                      <h4>{file.name}</h4>
                      <span>{(file.size / (1024 * 1024)).toFixed(2)} MB • {file.type || 'video/mp4'}</span>
                    </div>
                  </div>
                  <button className="clear-file-btn" onClick={() => setFile(null)}>Remove</button>
                </div>
              )}

              <div className="action-row">
                <button 
                  className="start-editing-btn" 
                  disabled={!file || !projectName.trim()}
                  onClick={startUploadAndTranscribe}
                >
                  Start Upload & Transcribe <ArrowRight size={18} />
                </button>
              </div>
            </div>
          ) : (
            <div className="uploading-state">
              <div className="progress-circle-wrapper">
                <Loader2 size={64} className="spinning-loader" color="var(--primary)" />
                <div className="progress-percentage">{Math.round(progress)}%</div>
              </div>
              <h3>Analyzing Video</h3>
              <p>{statusText}</p>
              
              <div className="progress-bar-container">
                <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
