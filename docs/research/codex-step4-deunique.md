TASK: Make the いろどり site visually distinct from its umicahi origin by replacing umicahi's signature decorations with いろどり's own design language. Work in /Users/remmakoga/Workspace/irodori-website/site. Keep the overall section flow, cleanliness, generous whitespace, the hero slider, the ticker, and the fade animations. Do most of this via public/assets/css/irodori.css (loaded last, wins the cascade); only touch JSX (src/components/irodori-sections.tsx) if strictly necessary for a change below. Do NOT edit common.css/top.css. Run `npm run build` at the end and fix errors. Do NOT ask questions; assume and proceed.

いろどり DESIGN LANGUAGE (apply this look): white base; brand colors green #7BB661 / amber #E6A23C / blue #4C97CC / pink #D7628A and their soft tints (#E8F2E2 / #FBEFD9 / #E2EFF7 / #F8E5ED); large rounded corners (radius ~22–34px); soft shadows (e.g. 0 18px 50px rgba(51,55,61,.08)); gentle pastel radial gradients; slow floating blurred color "blobs"; thin 4-color rainbow accents; dark footer #2C3036. Tasteful, airy, not busy.

CHANGES (each via irodori.css overrides unless noted):
1. HERO BACKGROUND — kill umicahi's animated wave. Override `.mainvisual::before` (currently bg_wave.jpg / bg_wave_mask.png with keyframes) to `background:none` (or a soft pastel radial-gradient wash), and add 2–3 slow floating blurred blobs behind the hero using a pseudo-element or layered radial-gradients in the brand colors (subtle, blurred, low opacity, slow keyframe drift). The hero slider photos must stay fully visible and on top.
2. CORNER NOTCHES — umicahi uses img_edge.svg corner cut-outs (e.g. on .staff_title, .footer_content via ::before/::after). Override those to plain large border-radius rounded corners; set those decorative ::before/::after that draw img_edge to `background:none`/`display:none` and apply `border-radius` to the panels instead.
3. DOT DIVIDERS — umicahi uses ptn_tile.gif dotted dividers (e.g. after .staff_title .title). Replace with a thin 4-color rainbow bar (linear-gradient hard stops green/amber/blue/pink, ~4px) or remove.
4. EPISODE LAYOUT — umicahi's episode slider uses centerMode + variableWidth + alternating nth-child margin-top offsets, which is a very recognizable umicahi signature. Neutralize the offset look: override `.episode_list .slick-slide`, `.episode_list_item`, and the nth-child margin-top/translate rules so the cards sit in an even, aligned row (equal size, equal vertical alignment, rounded corners, soft shadow). Keep slick working (do not break JS) — only change the CSS so it reads as a clean even card row, not the staggered umicahi look.
5. FOOTER — umicahi's footer uses foot_bg.jpg textured background. Override `.footer_content` (and footer top if needed) to a clean solid dark background #2C3036 with white text (or a subtle dark gradient), matching いろどり's footer. Ensure text/links/SNS icons stay legible on dark.
6. CARDS & RADII — give the journal cards, service image, message images, staff image, and any panels larger rounded corners (~20–28px) and the soft shadow above, for a softer いろどり feel.
7. SECTION RHYTHM — add a little more breathing room: keep but don't break layout; e.g. slightly increase section vertical padding if it reads cramped. Don't shift the grid structure.

CONSTRAINTS:
- Keep slick (hero + episode), simpleTicker (news), and scroll-fade working. Page must build and run.
- All photos and real content stay. White base + blue primary + tasteful multi-color accents.
- The goal: someone who knows umicahi should NOT immediately recognize this as the same template — but it should still feel clean and premium.

OUTPUT: summary of what changed, files touched, and `npm run build` result.
