# Dedicated Wan2.2 Video Generation (Google Colab GPU Backend)
This script sets up a FastAPI server on Google Colab that downloads and runs the official [Wan2.2 Mixture-of-Experts Video Model](https://github.com/Wan-Video/Wan2.2.git) to generate high-quality `.mp4` B-rolls for your React app.

## 1. Setup Google Colab
1. Go to [Google Colab](https://colab.research.google.com/) and create a new Notebook.
2. In the top menu, go to **Runtime > Change runtime type**.
3. Select **T4 GPU** (or A100/L4 if you have Colab Pro) and click Save.

## 2. Setup Wan2.2 Repository
Create a code cell and run:
```bash
!git clone https://github.com/Wan-Video/Wan2.2.git
%cd Wan2.2
!pip install -r requirements.txt
!pip install fastapi uvicorn pyngrok nest-asyncio
```

## 3. Run the Wan2.2 FastAPI Server
Create a new cell, paste the following, and hit Run. 
*(Remember to insert your free Ngrok auth token below!)*

```python
import os
import torch
from fastapi import FastAPI
from pydantic import BaseModel
import uvicorn
from pyngrok import ngrok
import nest_asyncio
from fastapi.staticfiles import StaticFiles

# 1. Initialize Server & Ngrok
app = FastAPI()
nest_asyncio.apply()

NGROK_AUTH_TOKEN = "YOUR_NGROK_TOKEN_HERE"
ngrok.set_auth_token(NGROK_AUTH_TOKEN)
public_url = ngrok.connect(8000).public_url

print(f"================================================================")
print(f"✅ SUCCESS! Paste this URL into your VideoAI App: {public_url}")
print(f"================================================================")

# 2. Setup Wan2.2 Pipeline
# Because Wan2.2 is an advanced model, we use Diffusers for easiest API serving.
# NOTE: A free T4 GPU has limited VRAM, so Wan2.2 might require CPU offloading.
from diffusers import WanPipeline
from diffusers.utils import export_to_video

print("Downloading Wan2.2 Model... (this takes several minutes)")
pipe = WanPipeline.from_pretrained(
    "Wan-Video/Wan2.2-I2V-14B", # Or the T2V 5B model if you prefer
    torch_dtype=torch.bfloat16
)
pipe.enable_model_cpu_offload()

os.makedirs("generated_videos", exist_ok=True)

class PromptRequest(BaseModel):
    prompt: str
    seed: int = 42

@app.post("/generate")
async def generate_video(req: PromptRequest):
    print(f"Generating video for prompt: {req.prompt}")
    output_path = f"generated_videos/wan22_out_{req.seed}.mp4"
    
    # Generate 1.5 seconds of video to prevent OOM errors on Colab T4
    video_frames = pipe(
        prompt=req.prompt,
        height=480,
        width=832,
        num_frames=21, # Adjust based on GPU VRAM availability
        num_inference_steps=30,
        guidance_scale=7.0
    ).frames[0]
    
    export_to_video(video_frames, output_path, fps=14)
    return {"video_url": f"{public_url}/videos/wan22_out_{req.seed}.mp4"}

app.mount("/videos", StaticFiles(directory="generated_videos"), name="videos")

# 3. Start API Server
uvicorn.run(app, host="0.0.0.0", port=8000)
```

## 4. Connect the Frontend
1. Copy the `https://xxxx.ngrok-free.app` URL from the output.
2. In your React Video Editor, paste it into the Colab Link input at the top right.
3. Click **AI Video**! The frontend will invoke your Wan2.2 GPU directly and stream the MP4 into your Editor's grid.
