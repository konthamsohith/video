export async function extractAudioFromVideo(videoFile: File): Promise<Float32Array> {
  return new Promise(async (resolve, reject) => {
    try {
      // Create a context at 16kHz to match Whisper requirements
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({
        sampleRate: 16000,
      });

      // We read the entire video file into memory
      // Note: For very large files (e.g. 500MB+), this might cause memory issues. 
      // Safe for standard social media clips used in this editor.
      const arrayBuffer = await videoFile.arrayBuffer();

      // Native browser media decoding! Magic!
      const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);

      if (audioBuffer.numberOfChannels === 0) {
        throw new Error("No audio channels found in video.");
      }

      // We extract the first channel (mono) as a Float32Array
      // because Whisper expects raw mono float audio
      const channelData = audioBuffer.getChannelData(0);
      
      resolve(channelData);
      
    } catch (err) {
      console.error("Audio extraction failed: ", err);
      reject(err);
    }
  });
}
