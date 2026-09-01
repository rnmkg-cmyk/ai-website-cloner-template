TASK: Rebrand the faithful UMICAHI Next.js port into the "いろどり (IRODORI)" 訪問看護ステーション website. This is STEP 2a: replace the logo, navigation, ALL Japanese text, brand colors, and contact/CTA with いろどり content, and convert the image-based section headings into real TEXT headings. KEEP the UMICAHI layout, structure, sliders, ticker and fade animations fully intact and working. Do NOT replace the photographic images yet — that is a later step; leave photo .jpg files in place (only update their alt text where it describes content).

PROJECT ROOT: /Users/remmakoga/Workspace/website-cloner (run there). Verify with `npm run build` at the end. Do NOT ask the user anything — state assumptions inline and proceed.

FILES TO EDIT:
- src/components/umicahi-top.tsx — the JSX for all sections (Header, MainVisual, News, Message, Service, Episode, Staff, Journal, Footer, FixedRecruitBnr, LoadOverlay).
- CREATE public/assets/css/irodori.css — ALL color + heading overrides go here. Do NOT edit common.css / top.css / init.css directly.
- src/app/layout.tsx — (a) add `<link rel="stylesheet" href="/assets/css/irodori.css" />` AFTER the top.css link so it cascades last and wins; (b) add Google Fonts for Zen Maru Gothic, Noto Serif JP, Noto Sans JP (via <link> to fonts.googleapis.com, weights: Zen Maru Gothic 500;700;900 / Noto Serif JP 500;600;700 / Noto Sans JP 400;500;700); (c) update <title> to "訪問看護ステーション いろどり ｜ あなたの人生に、彩りを。" and meta description to an いろどり one.

いろどり BRAND FACTS:
- 事業: 訪問看護ステーション いろどり（運営: イロドリグループ）／ 福岡県宗像市の実在の訪問看護事業。看護師・PT・OT が在宅で看護・リハビリ・こころのケアを提供。
- ブランドカラー: green #7BB661 / amber #E6A23C / blue #4C97CC / pink #D7628A ／ soft: green #E8F2E2, amber #FBEFD9, blue #E2EFF7, pink #F8E5ED ／ ink #33373D, ink-soft #6A7079, line #ECEEF0, white #FFFFFF, bg-tint #FAFAF8 ／ LINE green #06C755（LINE ボタンのみ）。
- フォント: Zen Maru Gothic（ロゴ・丸ゴ）/ Noto Serif JP（見出し）/ Noto Sans JP（本文）。
- ロゴ: テキストで「い(green) ろ(amber) ど(blue) り(pink)」を Zen Maru Gothic 900、隣に小さく「訪問看護ステーション」。
- キャッチ: あなたの人生に、彩りを。
- 理念: 情熱と愛のある訪問看護 ／ 「あなたの人生に彩りを。らしく生きるを支える」

COLOR MAPPING (write as overrides in irodori.css; white base, blue primary, multi-color as tasteful accents like the business card):
- Primary accent #0098bc (links, buttons, borders, headings, hover backgrounds, .c_blue text) → blue #4C97CC.
- Service / contact-icon gradients (#78c8dc → #44a4bb, and similar 130deg teal gradients) → blue gradient #6FB3D9 → #4C97CC.
- Accent touches in green/amber/pink: the footer ACCESS term tags (`.term span`), service-area pills, and the logo characters. Keep it tasteful — do not rainbow everything.
- Any teal hover-fill (e.g. news section hover #0098bc) → #4C97CC.

CONVERT IMAGE HEADINGS → TEXT (edit JSX to replace the `<img>`/`<picture>` heading with a styled text element, and style it in irodori.css with Noto Serif JP so it visually fills the same area; keep surrounding layout/margins):
- Hero copy `.mainvisual_copy` (was main_copy.png) → text "あなたの人生に、彩りを。" — Noto Serif JP, large, with 彩り emphasized (e.g. an amber underline or pink color). Must overlay the slider in the same position.
- `.news_title` (news_title.png) → "お知らせ".
- `.message .title` (message_title.png) → "情熱と愛のある訪問看護".
- `.service .title` (service_title.png) → "おうちで受けられる、看護とリハビリ。".
- `.episode .title` (episode_title.png "UMICAHI EPISODE") → "IRODORI VOICE ／ 利用者さんの声".
- `.staff .title` (staff_title.png) → "いろどりのスタッフ"; the `.en` label "UMICAHI STAFF" → "IRODORI STAFF".
- `.journal .title` (journal_title.png) → "お知らせ・Instagram".

TEXT CONTENT (replace umicahi text with these いろどり texts):
- Header: logo → multi-color い/ろ/ど/り text + "訪問看護ステーション". Nav (5 umicahi slots → use these, drop extras): 私たちについて(/#message), サービス(/#service), 採用情報(/#staff or #), 会社概要(/#footer), お知らせ(/#journal). お問い合わせ button → "公式LINE" (href="#", keep target). The header SP banners (付き添い同行 / RECRUIT) → repurpose alt/links to いろどり採用 or 公式LINE (href="#"); leave their image files for now.
- Hero tagline: あなたの人生に、彩りを。
- News ticker li (1 item ok): "スタッフ募集中！ご相談・ご応募は公式LINEからお気軽にどうぞ。"
- Message (理念): heading "情熱と愛のある訪問看護"; body (3 paragraphs, keep the original 3-paragraph structure & the highlight spans recolored to blue/pink):
  1) 「あなたの人生に彩りを。らしく生きるを支える」
  2) 病気や障がいがあっても、住み慣れたおうちで、その人らしく過ごせるように。わたしたちは、利用者さん一人ひとりの「こうありたい」に寄り添い、暮らしに小さな彩りを添えていく訪問看護を大切にしています。
  3) 精神疾患・発達障がい・脳血管障がい・神経難病など、幅広い年齢層・症状の方へ。情熱と愛をもって、ご本人とご家族の毎日を支えます。
  Button → "いろどりについて" (#).
- Service: heading "おうちで受けられる、看護とリハビリ。"; body: 看護師・理学療法士(PT)・作業療法士(OT)が連携し、医療的ケアから日常動作のリハビリ、こころのケアまで、ご自宅で総合的に支えます。精神疾患・発達障がい・脳血管障がい・神経難病など、幅広い年齢・症状に対応します。 Button → "サービスの詳細へ" (#).
- Episode (利用者さんの声, 仮): keep the slider untouched (photos stay). Update the lead text to: 「○○したい」「家に帰りたい」——そんな願いに寄り添う中で出会った、暮らしの中の小さな彩りのエピソードをご紹介します。 alt text → "利用者さんとの時間".
- Staff: body: いろどりの財産は、その人“らしさ”を支える専門職のチーム。看護・リハビリ・こころのケアの仲間をご紹介します。 Button → "スタッフ紹介へ" (#).
- Journal: lead "いろどりの最新情報・日々の様子を発信中。" keep the 3 cards (placeholder titles/dates ok, photos stay), button → "一覧へ".
- Footer CONTACT: heading "CONTACT"; desc "ご相談・ご応募は公式LINEから"; TEL 0940-51-5515 (tel:0940515515), note "[受付]　9:00 - 18:00"; the mail block → 公式LINE block ("公式LINEへ", href="#"). ACCESS: 訪問看護ステーション いろどり ／ 〒811-4183 福岡県宗像市土穴3-2-37 1F ／ [TEL] 0940-51-5515. The umicahi 2nd facility block → repurpose into "対応エリア: 宗像市・福津市・遠賀郡(一部)" (keep the list layout). Footer logo → いろどり multi-color text. SNS: Instagram, YouTube, Facebook, X (href="#"). Footer nav links → 私たちについて/サービス/採用情報/会社概要/お知らせ/公式LINE. Copyright → "© 2026 いろどり（イロドリグループ）".
- FixedRecruitBnr: repurpose to "いろどり採用 ／ 公式LINEで応募" (href="#"); keep banner image for now.

CONSTRAINTS:
- KEEP the umicahi layout, spacing, slider/ticker/fade animations fully working; the page must still build and the legacy JS (jquery/slick/simpleTicker) must still run unchanged.
- ALL color and heading restyling via public/assets/css/irodori.css (loaded last). Do NOT edit common.css/top.css/init.css.
- Do NOT replace photo .jpg images this step (main_img/message_img/service_img/staff_img/episode_img). Only change alt text.
- Japanese must read naturally for a real 訪問看護 business. Keep all CTAs pointing to "#" placeholders (公式LINE/採用 real URLs come later).
- Do NOT ask questions; assume and proceed.

OUTPUT: (1) summary, (2) files created/modified, (3) `npm run build` result.
