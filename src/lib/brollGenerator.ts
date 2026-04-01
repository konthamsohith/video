// AI Video B-Roll Pipeline connecting to Google Colab GPU Backend (Wan2.2)
export async function generateBRoll(transcriptChunk: string, colabUrl: string): Promise<string> {
  const safeText = transcriptChunk.toLowerCase().replace(/[^a-z0-9 ]/g, "");
  const stopWords = ['the', 'a', 'an', 'and', 'to', 'is', 'in', 'of', 'on', 'with', 'for', 'it', 'that', 'this', 'we', 'are', 'you', 'so', 'was', 'as'];
  const extractedWords = safeText.split(' ').filter(w => !stopWords.includes(w) && w.length > 3);
  
  const corePrompt = extractedWords.slice(0, 4).join(', ');
  const seed = Math.floor(Math.random() * 100000);
  
  if (!colabUrl) {
    console.warn("No Colab URL provided. Falling back to simple proxy.");
    return `https://picsum.photos/seed/${seed}/1280/720`;
  }

  const enhancedPrompt = `cinematic video broll, ${corePrompt}, highly detailed, professional cinematography, 720p resolution`;
  const cleanUrl = colabUrl.endsWith('/') ? colabUrl.slice(0, -1) : colabUrl;
  const generateEndpoint = `${cleanUrl}/generate`;

  try {
    console.log(`[Wan2.2 GPU Backend] Instructing GPU to generate video for: "${enhancedPrompt}"`);
    
    // The FastAPI Colab Backend accepts a POST request
    const response = await fetch(generateEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: enhancedPrompt, seed: seed })
    });
    
    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Wan2.2 Server Error: ${response.status} - ${errText}`);
    }
    
    const data = await response.json();
    
    if (data && data.video_url) {
      return data.video_url; // Resolves to the newly generated .mp4 URL!
    } else {
      throw new Error("Invalid response from Wan2.2 server.");
    }
  } catch (err) {
    console.error("Wan2.2 GPU Generation Failed:", err);
    throw err;
  }
}
