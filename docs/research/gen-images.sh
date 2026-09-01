#!/bin/bash
export PATH="/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"
cd /Users/remmakoga/Workspace/website-cloner || exit 1
CODEX=/Users/remmakoga/.superset/bin/codex
LOG=/tmp/codex-img-batch.log
echo "BATCH START $(date)" > "$LOG"

gen() {
  local name="$1" w="$2" h="$3" w2="$4" h2="$5" ws="$6" hs="$7" scene="$8"
  echo "" >> "$LOG"; echo "===== GEN $name (${w}x${h}) =====" >> "$LOG"
  local prompt="TASK: Generate ONE photorealistic image using Codex's built-in imagegen tool (GPT Image 2.0 — the same tool the line-sticker-generate and presentations skills use). Use imagegen directly; do NOT call external HTTP APIs or curl, do NOT read API keys, do NOT search for local models. Generate exactly ONE image in this run (single request avoids the burst rate limit).

IMAGE (photorealistic, NOT illustration; Japanese people and a Japanese home interior; natural soft light, warm tones, shallow depth of field; friendly professional home-visit nursing 訪問看護; NO text, NO logos, NO watermark):
${scene}

SAVE (use sips; PATH has /usr/bin): resize/crop to EXACTLY ${w}x${h} px, high-quality JPEG, overwrite public/assets/img/top/${name}.jpg ; then create public/assets/img/top/${name}@2x.jpg (${w2}x${h2}) and public/assets/img/top/${name}_sp.jpg (${ws}x${hs}) from it. Run 'sips -g pixelWidth -g pixelHeight' on the 3 files and report.
IF RATE-LIMITED / TooManyRequests: report it and stop immediately (no retry loop, no local models)."
  "$CODEX" exec --sandbox workspace-write --skip-git-repo-check --cd /Users/remmakoga/Workspace/website-cloner "$prompt" < /dev/null >> "$LOG" 2>&1
  echo "===== END $name =====" >> "$LOG"
}

gen main_img02 1100 880 2200 1760 800 640 "A Japanese physical/occupational therapist gently assisting an elderly Japanese man with a standing-up and walking exercise in a bright tatami room at home; supportive, encouraging, warm smiles."
gen main_img03 1100 880 2200 1760 800 640 "A visiting nurse and an elderly person sharing a relaxed moment with tea and gentle conversation near a sunny window with flowers, in a cozy Japanese home; soft warm light."
gen message_img01 740 1480 1480 2960 540 1080 "Vertical portrait composition: a young visiting nurse gently holding an elderly woman's hand with both hands, warm reassuring expression, at home; tender and hopeful."
gen message_img02 736 1456 1472 2912 540 1068 "Vertical portrait: a visiting nurse smiling and listening warmly to an elderly person who is talking, in a bright Japanese living room; natural light, caring."
gen service_img01_2 1680 1434 3360 2868 840 717 "A visiting nurse performing a gentle health check (taking blood pressure) on an elderly patient at home; professional, reassuring, clean bright room."
gen staff_img01 2480 1120 2480 1120 1240 560 "A wide horizontal group portrait of a friendly multi-disciplinary home-visit nursing team (nurses, a physical therapist, an occupational therapist; mostly in their 20s-30s, both men and women) standing together and smiling in a bright clean room; banner composition with space around them."
gen episode_img01 1200 960 2400 1920 800 640 "An elderly person and a visiting care staff member enjoying seasonal flowers together in a sunny garden, both smiling happily outdoors; warm and joyful."
gen episode_img02 1200 960 2400 1920 800 640 "An elderly person enjoying a favorite hobby (calligraphy or handicraft) together with a visiting staff member at home; focused and cheerful."
gen episode_img03 1200 960 2400 1920 800 640 "A warm family moment: an elderly person, a family member, and a visiting nurse spending relaxed time together in a cozy living room; smiles and togetherness."

echo "" >> "$LOG"; echo "BATCH DONE $(date)" >> "$LOG"
