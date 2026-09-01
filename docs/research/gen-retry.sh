#!/bin/bash
export PATH="/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"
cd /Users/remmakoga/Workspace/website-cloner || exit 1
CODEX=/Users/remmakoga/.superset/bin/codex
LOG=/tmp/codex-img-retry.log
echo "RETRY START $(date)" > "$LOG"

gen() {
  local name="$1" w="$2" h="$3" w2="$4" h2="$5" ws="$6" hs="$7" scene="$8"
  echo "" >> "$LOG"; echo "===== GEN $name (${w}x${h}) =====" >> "$LOG"
  local prompt="TASK: Generate ONE photorealistic image using Codex's built-in imagegen tool (GPT Image 2.0 — the same tool the line-sticker-generate and presentations skills use). Use imagegen directly; do NOT call external HTTP APIs or curl, do NOT read API keys, do NOT search for local models. Generate exactly ONE image in this run.

IMAGE (photorealistic, NOT illustration; Japanese people and a Japanese interior; natural soft light, warm tones, shallow depth of field; friendly professional home-visit nursing 訪問看護; NO text, NO logos, NO watermark):
${scene}

SAVE (use sips): resize/crop to EXACTLY ${w}x${h} px, high-quality JPEG, overwrite public/assets/img/top/${name}.jpg ; then create public/assets/img/top/${name}@2x.jpg (${w2}x${h2}) and public/assets/img/top/${name}_sp.jpg (${ws}x${hs}). Run sips to confirm.
IF RATE-LIMITED: report and stop immediately."
  "$CODEX" exec --sandbox workspace-write --skip-git-repo-check --cd /Users/remmakoga/Workspace/website-cloner "$prompt" < /dev/null >> "$LOG" 2>&1
  echo "===== END $name =====" >> "$LOG"
}

gen staff_img01 2480 1120 2480 1120 1240 560 "A wide horizontal group portrait of a friendly multi-disciplinary home-visit nursing team (nurses, a physical therapist, an occupational therapist; mostly in their 20s-30s, both men and women) standing together and smiling in a bright clean room; banner composition with space around them."
gen episode_img02 1200 960 2400 1920 800 640 "An elderly person enjoying a favorite hobby (calligraphy or handicraft) together with a visiting staff member at home; focused and cheerful."

echo "" >> "$LOG"; echo "RETRY DONE $(date)" >> "$LOG"
