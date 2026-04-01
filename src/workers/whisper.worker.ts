import { pipeline, env } from '@xenova/transformers';

// Disable local models to force downloading from huggingface
env.allowLocalModels = false;
env.useBrowserCache = true;

class PipelineFactory {
  static task = 'automatic-speech-recognition';
  static model = 'Xenova/whisper-tiny.en';
  static instance: any = null;

  static async getInstance(progressCallback: Function) {
    if (this.instance === null) {
      this.instance = await pipeline(this.task, this.model, {
        progress_callback: progressCallback
      });
    }
    return this.instance;
  }
}

self.addEventListener('message', async (event) => {
  const { audioData, type } = event.data;

  if (type === 'transcribe') {
    try {
      self.postMessage({ status: 'loading' });

      // Load model
      const transcriber = await PipelineFactory.getInstance((data: any) => {
        self.postMessage({ status: 'progress', data });
      });

      self.postMessage({ status: 'transcribing' });

      // Run transcription
      const output = await transcriber(audioData, {
        chunk_length_s: 30,
        stride_length_s: 5,
        return_timestamps: true,
      });

      self.postMessage({ 
        status: 'complete', 
        result: output 
      });

    } catch (err: any) {
      self.postMessage({ status: 'error', error: err.message });
    }
  }
});
