TASK: Structural redesign of two sections of the いろどり site to further differentiate it from umicahi and match いろどり's own design. Work in /Users/remmakoga/Workspace/irodori-website/site. Edit the JSX in src/components/irodori-sections.tsx and styles in public/assets/css/irodori.css (and page.tsx if section order changes). Do NOT edit common.css/top.css. Keep the hero slider, news ticker, episode slider, and scroll-fade working. Run `npm run build` at the end and fix errors. Do NOT ask questions; assume and proceed.

いろどり brand colors: green #7BB661 / amber #E6A23C / blue #4C97CC / pink #D7628A, soft tints #E8F2E2 / #FBEFD9 / #E2EFF7 / #F8E5ED, ink #33373D, white base, large radii ~22-28px, soft shadow 0 18px 50px rgba(51,55,61,.08). LINE green #06C755.

=== PART A: Convert the Service section into a 4-card grid ===
The current Service component renders a single image + text block (umicahi style). Replace its INNER content with a 4-card grid (keep the outer <section class="section service ..."> wrapper and its fade classes so animations still work). The 4 cards (each: a colored rounded icon, a Noto Serif JP heading, a short body):
1. 訪問看護 (green icon): 健康状態の観察、服薬管理、医療的ケア、療養上のお世話。安心して在宅療養を続けられるよう支えます。
2. リハビリ（PT/OT）(blue icon): 理学療法士・作業療法士による機能訓練や生活動作の練習。「できる」を増やし、暮らしの自立を後押しします。
3. こころのケア (pink icon): 精神疾患・発達障がいのある方の在宅生活を支援。生活リズムや通院、ご本人とご家族の不安に寄り添います。
4. 幅広い対応 (amber icon): 脳血管障がい・神経難病など、幅広い年齢・症状に対応。お一人おひとりに合わせたケアを組み立てます。
- Keep a centered section heading "おうちで受けられる、看護とリハビリ。" (Noto Serif JP) and a short lead above the grid.
- Cards: white bg, 1px line border or soft shadow, rounded ~22px, hover lift. Icon: ~56px rounded square with the soft tint bg and the brand color icon (use simple inline SVG line icons — e.g. heart, activity, person, home — color per card). 4 columns on desktop, 2 on tablet, 1 on mobile.
- The existing service photo (service_img01_2.jpg) may be reused as a full-width rounded banner ABOVE the cards, or dropped — your call; keep it tasteful.
- Add the tag row under the cards (small pills): 精神疾患 / 発達障がい / 脳血管障がい / 神経難病 / 幅広い年齢層.
- Style all of this in irodori.css (you may override/replace the umicahi .service inner rules). Keep the section's fade animation.

=== PART B: Add a dedicated Recruit (採用) section ===
いろどり's top priority is recruiting; umicahi has no such section. Add a NEW recruit section in irodori-sections.tsx, placed AFTER the Staff section and BEFORE Journal (update page.tsx ordering accordingly). Design (match いろどり mockup's recruit banner):
- Full-width section with a vivid gradient background: linear-gradient(120deg, #4C97CC 0%, #5AA9C7 48%, #7BB661 100%) with soft white radial glows; white text; large rounded inner panel feel; generous padding.
- Eyebrow "Recruit ／ 採用情報"; heading (Noto Serif JP) "いろどりで、働く。"; lead: 「その人らしさ」を支える仕事を、あたたかいチームで。20〜30代の若手も活躍中。あなたの「やってみたい」を、いろどりは歓迎します。
- Pills: 看護師 / 理学療法士（PT）/ 作業療法士（OT）/ 若手歓迎 (semi-transparent white pills).
- Two CTA buttons: 「採用情報を見る」(white button, href="#") and 「公式LINEで応募」(LINE green #06C755 button with the LINE icon, href="#").
- Optional: reuse staff_img01.jpg as a rounded image on the side, or keep it text-focused. Keep it clean.
- Give the new section a class like `section recruit` and add `fade fade_group` so the existing scroll-fade applies. Style in irodori.css.

=== PART C: Remove the floating recruit banner ===
Remove the FixedRecruitBnr — the floating/fixed "いろどり採用 ／ 公式LINEで応募" banner (originally umicahi's `.bnr_recruit_fixed`, shown over a faint photo). Remove `<FixedRecruitBnr />` from src/app/page.tsx (and you may delete its component export from irodori-sections.tsx). The recruit CTA is now covered by the new Recruit section in PART B, so this floating banner is redundant. Do NOT remove other header/footer content — only this floating banner.

CONSTRAINTS:
- Keep hero slick, news simpleTicker, episode slick, and scroll-fade all working; page must build and run.
- White base + blue primary + tasteful multi-color. Real いろどり content only.
- Don't break the other sections.

OUTPUT: summary, files changed, and `npm run build` result.
