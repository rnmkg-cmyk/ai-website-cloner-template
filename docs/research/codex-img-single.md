TASK: Generate ONE photorealistic image using Codex's built-in **imagegen tool** (the GPT Image 2.0 image generation tool — the SAME one the `line-sticker-generate` and `presentations` skills use). Then save it at a specific path and size.

IMPORTANT — generation method:
- Use the Codex `imagegen` tool directly for raster image generation. Do NOT call any external HTTP API, do NOT use curl, do NOT read API keys, do NOT search for local diffusion models.
- Generate exactly ONE image in this run (single request — this avoids the rate limit that triggers on rapid multi-image bursts).

IMAGE (photorealistic, NOT illustration; Japanese people + Japanese home interior; natural soft light, warm tones, shallow depth of field; friendly professional home-visit nursing; NO text, NO logos, NO watermark):
- A young Japanese female visiting nurse smiling warmly beside an elderly Japanese woman in a bright living/tatami room at home. Gentle, hopeful, "adding color to life" feeling.

SAVE (use sips; PATH includes /usr/bin):
- Resize/crop to EXACTLY 1100x880 px (5:4), save as high-quality JPEG, overwriting: public/assets/img/top/main_img01.jpg
- Also create from it: public/assets/img/top/main_img01@2x.jpg (2200x1760) and public/assets/img/top/main_img01_sp.jpg (800x640)
- Run `sips -g pixelWidth -g pixelHeight` on the 3 saved files and report dimensions.

IF RATE-LIMITED: report the rate-limit immediately and stop (do not retry-loop, do not search local models). 

OUTPUT: whether the image was generated and saved, the 3 file paths with confirmed pixel dimensions, and a one-line description of the scene.
