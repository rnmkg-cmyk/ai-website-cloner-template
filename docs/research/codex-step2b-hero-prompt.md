TASK: Generate 3 PHOTOREALISTIC Japanese home-visit nursing (訪問看護) hero photos for the "いろどり" website and save them as the hero slider images, replacing the current UMICAHI photos. Use your image-generation capability.

PROJECT: /Users/remmakoga/Workspace/website-cloner

REPLACE these 3 hero-slider files (displayed at 1100x880, 5:4 landscape):
- public/assets/img/top/main_img01.jpg
- public/assets/img/top/main_img02.jpg
- public/assets/img/top/main_img03.jpg

BRAND: いろどり = 訪問看護ステーション (home-visit nursing) in Munakata, Fukuoka, Japan. Mood: warm, bright, hopeful — "あなたの人生に、彩りを。" (adding color to your life). Photos must look like real professional photography, NOT illustration, NOT heavily color-tinted.

IMAGE CONTENT (photorealistic, Japanese people, Japanese home interiors, natural soft light, warm tones, shallow depth of field, friendly professional healthcare; NO text, NO logos, NO watermarks):
- main_img01.jpg: A young Japanese female visiting nurse smiling warmly beside an elderly Japanese woman in a bright living/tatami room at home. Gentle, hopeful.
- main_img02.jpg: A Japanese physical/occupational therapist gently assisting an elderly Japanese man with a standing/walking exercise at home; supportive, encouraging.
- main_img03.jpg: A nurse and an elderly person sharing a relaxed moment (tea or conversation, near a window with plants/flowers) in a cozy Japanese home; soft warm light.

SAVE / SIZING (use sips; PATH includes /usr/bin) — CRITICAL: save each image IMMEDIATELY after generating it, ONE AT A TIME. Do NOT wait until all 3 are generated before saving (a later rate-limit must not discard earlier successes).
For each image N (do 1, then 2, then 3):
  a. Generate image N.
  b. IMMEDIATELY resize+crop to EXACTLY 1100x880 px (5:4) and save as JPEG overwriting public/assets/img/top/main_img0N.jpg; then create main_img0N@2x.jpg (2200x1760) and main_img0N_sp.jpg (800x640) from it.
  c. Only then move on to image N+1.
If any generation hits a rate limit / TooManyRequests, KEEP every image already saved (do NOT delete or revert them) and stop. Report exactly which main_img0N (and variants) were saved, and run `sips -g pixelWidth -g pixelHeight` on each saved file to confirm dimensions. Skipped images can be generated in a later run.

CONSTRAINTS:
- Photorealistic only — natural Japanese home-visit nursing scenes. Absolutely no on-image text/letters.
- Do NOT modify any code or CSS — ONLY generate and save these image files.
- Do NOT ask questions; proceed and report exactly what you generated and the final pixel sizes.

OUTPUT: the list of files written with their confirmed pixel dimensions, and one-line description of each generated scene.

IMPORTANT (fail fast): If image generation returns a rate-limit / quota error, do NOT loop-retry for minutes and do NOT search the machine for local generation models. Report the rate-limit failure immediately, state which images (if any) succeeded, and exit so the caller can decide.
