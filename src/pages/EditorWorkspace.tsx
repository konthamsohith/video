import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Play, Pause, SkipBack, Scissors, 
  Type, Image as ImageIcon, Sparkles, 
  Download, ChevronLeft, Layers, Expand, Loader2, Link2
} from 'lucide-react';
import { generateBRoll } from '../lib/brollGenerator';
import './EditorWorkspace.css';

interface TranscriptChunk {
  timestamp: [number, number];
  text: string;
}

const formatTime = (seconds: number | null) => {
  if (seconds === null || seconds === undefined) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
};

export const EditorWorkspace = () => {
  const { id } = useParams();
  const [projectData, setProjectData] = useState<any>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [generatedAssets, setGeneratedAssets] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState<string | null>(null);
  const [colabUrl, setColabUrl] = useState<string>('https://liminal-mac-uncomplementally.ngrok-free.dev');

  useEffect(() => {
    // Load the AI Draft from LocalStorage
    const draft = localStorage.getItem('video_project_draft');
    if (draft) {
      try {
        const parsed = JSON.parse(draft);
        setProjectData(parsed);
      } catch(e) { 
        console.error("Failed to parse project draft", e);
      }
    }
  }, []);

  const handleGenerateBRoll = async () => {
    if (!projectData?.chunks || projectData.chunks.length === 0) return;
    
    setIsGenerating(true);
    
    try {
      const chunksToGenerate = projectData.chunks.slice(0, 3);
      
      const newAssets: string[] = [];
      for (const chunk of chunksToGenerate) {
        if (chunk.text.length > 10) {
          const videoUrl = await generateBRoll(chunk.text, colabUrl);
          newAssets.push(videoUrl);
        }
      }
      
      setGeneratedAssets((prev) => [...prev, ...newAssets]);
      if (!selectedAsset && newAssets.length > 0) {
        setSelectedAsset(newAssets[0]);
      }
      
    } catch (err: any) {
      alert("AI Generation Error: " + err.message + "\n\nMake sure your Wan2.2 Colab Server is running and the Ngrok URL is completely correct.");
    } finally {
      setIsGenerating(false);
    }
  };

  const isVideo = (url: string | null) => url && url.includes('.mp4');

  return (
    <div className="workspace-layout">
      {/* Top Navigation */}
      <header className="workspace-header">
        <div className="header-left">
          <Link to="/dashboard" className="back-btn">
            <ChevronLeft size={20} />
            <span>Dashboard</span>
          </Link>
          <div className="project-title-group">
            <h2>{projectData?.name || `Project ${id}`}</h2>
            <span className="status-badge">Auto-Saved</span>
          </div>
        </div>
        
        <div className="header-right">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.05)', padding: '4px 12px', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.1)' }}>
            <Link2 size={14} color="var(--primary)" />
            <input 
              type="text" 
              placeholder="Paste Wan2.2 Ngrok URL..." 
              value={colabUrl}
              onChange={(e) => setColabUrl(e.target.value)}
              style={{ background: 'transparent', border: 'none', color: 'white', fontSize: '0.8rem', outline: 'none', width: '200px' }}
            />
          </div>
          <button className="export-btn" style={{ marginLeft: '12px' }}>
            <Download size={16} /> Ensure Export
          </button>
        </div>
      </header>

      <main className="workspace-main">
        {/* Left Sidebar: Tools & Assets */}
        <aside className="sidebar left-sidebar">
          <div className="sidebar-nav">
            <button className="tool-btn active"><ImageIcon size={20} /><span>Media</span></button>
            <button className="tool-btn"><Type size={20} /><span>Text</span></button>
            <button className="tool-btn"><Sparkles size={20} /><span>AI Magic</span></button>
            <button className="tool-btn"><Layers size={20} /><span>Elements</span></button>
          </div>
          
          <div className="sidebar-content">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ margin: 0 }}>Project Assets</h3>
              <button 
                onClick={handleGenerateBRoll} 
                disabled={isGenerating || !projectData?.chunks}
                style={{
                  background: 'var(--accent-gradient)', border: 'none', color: 'white',
                  padding: '6px 12px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600,
                  cursor: isGenerating ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '6px', opacity: isGenerating ? 0.7 : 1
                }}
              >
                {isGenerating ? <Loader2 size={12} className="spinning-loader" /> : <Sparkles size={12} />} 
                {isGenerating ? 'Generating...' : colabUrl ? 'Wan2.2 GPU' : 'Auto B-Roll'}
              </button>
            </div>

            <div className="asset-grid">
              <div 
                className="asset-item placeholder" 
                title="Original Video"
                onClick={() => setSelectedAsset(null)}
                style={{ border: selectedAsset === null ? '2px solid var(--primary)' : '1px solid rgba(255, 255, 255, 0.1)' }}
              >
                Primary Footage
              </div>
              
              {generatedAssets.map((url, idx) => (
                <div 
                  key={idx} 
                  className="asset-item" 
                  onClick={() => setSelectedAsset(url)}
                  style={{ 
                    padding: 0, 
                    overflow: 'hidden', 
                    cursor: 'pointer',
                    border: selectedAsset === url ? '2px solid var(--primary)' : '1px solid rgba(255, 255, 255, 0.1)',
                    position: 'relative'
                  }}
                >
                  {isVideo(url) ? (
                    <>
                      <video src={url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} muted loop playsInline />
                      <div style={{ position: 'absolute', bottom: '4px', right: '4px', background: 'rgba(0,0,0,0.6)', padding: '2px 4px', borderRadius: '4px' }}>
                        <Play size={10} color="#fff" />
                      </div>
                    </>
                  ) : (
                    <img src={url} alt={`Generated B-Roll ${idx}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  )}
                </div>
              ))}
              
              {isGenerating && (
                 <div className="asset-item placeholder" style={{ border: '1px dashed var(--primary)', flexDirection: 'column', gap: '8px' }}>
                   <Loader2 size={24} className="spinning-loader" color="var(--primary)" />
                   <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.5)', textAlign: 'center' }}>Wan2.2<br/>GPU Active</span>
                 </div>
              )}
            </div>
          </div>
        </aside>

        {/* Center: Video Player & Timeline */}
        <div className="workspace-center">
          
          <div className="player-container">
            <div className="video-player-shell aspect-16-9">
              {selectedAsset ? (
                 isVideo(selectedAsset) ? (
                    <video src={selectedAsset} autoPlay={isPlaying} loop muted style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute' }} />
                 ) : (
                    <img src={selectedAsset} alt="Player Preview" style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute' }} />
                 )
              ) : null}
              <span className="watermark" style={{ zIndex: 2, pointerEvents: 'none' }}>{selectedAsset ? '' : 'PLAYER PREVIEW'}</span>
              <button 
                className="giant-play-btn"
                style={{ zIndex: 3 }}
                onClick={() => setIsPlaying(!isPlaying)}
              >
                {isPlaying ? <Pause size={48} fill="currentColor"/> : <Play size={48} fill="currentColor" />}
              </button>
            </div>
            
            <div className="player-controls">
               <button className="ctrl-btn"><SkipBack size={18}/></button>
               <button className="ctrl-btn main" onClick={() => setIsPlaying(!isPlaying)}>
                 {isPlaying ? <Pause size={20} fill="currentColor"/> : <Play size={20} fill="currentColor"/>}
               </button>
               <span className="timecode">0:00 / 0:30</span>
               <div className="spacer"></div>
               <button className="ctrl-btn"><Expand size={18}/></button>
            </div>
          </div>

          <div className="timeline-container">
            <div className="timeline-header">
              <div className="timeline-tools">
                <button className="timeline-tool"><Scissors size={16}/> Split</button>
              </div>
            </div>
            <div className="timeline-tracks">
              {/* Video Track */}
              <div className="track">
                <div className="track-header"><ImageIcon size={14}/> Video</div>
                <div className="track-content">
                  <div className="clip video-clip" style={{ width: '60%' }}>Main Footage</div>
                  {generatedAssets.length > 0 && <div className="clip video-clip" style={{ width: '25%', left: '60%', position: 'absolute', background: 'rgba(206, 73, 1, 0.4)', border: '1px solid var(--primary)' }}>Wan2.2 Video</div>}
                </div>
              </div>
              {/* Audio/Text Track */}
              <div className="track">
                <div className="track-header"><Type size={14}/> Text</div>
                <div className="track-content">
                  <div className="clip text-clip" style={{ width: '40%' }}>Caption Segment 1</div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Sidebar: Transcriptions & Captions */}
        <aside className="sidebar right-sidebar transcript-panel">
          <div className="panel-header">
            <h3><Sparkles size={16} color="var(--primary)"/> AI Transcript</h3>
          </div>
          
          <div className="transcript-content">
            {projectData ? (
              projectData.chunks && projectData.chunks.length > 0 ? (
                projectData.chunks.map((chunk: TranscriptChunk, idx: number) => (
                  <div key={idx} className="transcript-chunk">
                    <span className="chunk-time">
                      {formatTime(chunk.timestamp[0])} - {formatTime(chunk.timestamp[1])}
                    </span>
                    <p className="chunk-text" contentEditable={true} suppressContentEditableWarning={true}>
                      {chunk.text.trim()}
                    </p>
                  </div>
                ))
              ) : (
                <div className="transcript-chunk">
                  <p className="chunk-text" contentEditable={true} suppressContentEditableWarning={true}>
                    {projectData.transcript}
                  </p>
                </div>
              )
            ) : (
              <div className="empty-state">
                <p>No project data found. Try uploading a video first.</p>
              </div>
            )}
          </div>
        </aside>

      </main>
    </div>
  );
};
