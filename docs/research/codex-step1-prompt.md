TASK: Convert the existing static mirror of the UMICAHI top page into a Next.js (App Router) React implementation INSIDE the project at /Users/remmakoga/Workspace/website-cloner, REUSING the original CSS/JS/images verbatim so the result is pixel-perfect identical to the static mirror. Do NOT rewrite styles to Tailwind. This is STEP 1 (a faithful port); a separate later step will rebrand it to "いろどり".

CONTEXT (everything you need is in this repo — do not ask questions):
- A complete static mirror exists at ./umicahi-clone/ : index.html + assets/css/{common,top,init,slick,slick-theme}.css + assets/js/{jquery.min,slick,functions,jquery.simpleTicker,top}.js + assets/img/{common,top}/ (~125 files). index.html references everything via ABSOLUTE paths (/assets/...). common.css @imports init.css, slick.css, slick-theme.css and 3 Google Fonts; its url() refs are CSS-relative (../img/...). READ ./umicahi-clone/index.html to get the exact markup for every section.
- The Next.js template is this same project root: src/app/{layout.tsx,page.tsx,globals.css}, src/components/, package.json (Next 16, React 19, Tailwind v4 + shadcn — to be neutralized), next.config.ts.
- The original page is driven by jQuery + slick + jquery.simpleTicker + functions.js + top.js:
  - top.js: fades out `.load` after 1200ms; inits slick on `.mainvisual .slide` (fade:true, autoplay:true, autoplaySpeed:6000, speed:2000); inits slick on `.episode_list_inner` (centerMode, variableWidth, infinite, autoplay); runs `$.simpleTicker($('.news_inner'),{effectType:'fade'})`.
  - functions.js: scroll-fade reveal (.fade -> .fadeIn), sticky header (body.active when scrollTop>800 reveals .header_fixed), SP hamburger (body.nav_active / Menu↔Close), fixed recruit banner hide (.bnr_recruit_fixed .out near footer).

REQUIRED APPROACH (follow exactly — this is the validated plan):
1. Copy the entire asset tree into Next public/: run `cp -R umicahi-clone/assets public/assets`. This makes both the absolute /assets/... URLs in markup AND the CSS url(../img/..) refs resolve unchanged. Do NOT copy umicahi-clone/index.html into public/.
2. src/app/layout.tsx: set `<html lang="ja">`; in the head, render TWO stylesheet links IN THIS ORDER — `/assets/css/common.css` then `/assets/css/top.css` (the browser resolves common.css's @import chain: init/slick/slick-theme/fonts). Set `<body className="top">`. REMOVE the Geist font setup and ALL Tailwind utility classes (h-full, antialiased, min-h-full, flex, flex-col) from html/body. Keep metadata (title/description) reasonable for UMICAHI.
3. src/app/globals.css: empty it (remove @import 'tailwindcss', 'tw-animate-css', 'shadcn/tailwind.css' and the @layer base reset). init.css is the real reset; Tailwind preflight must not fight it. It's fine to leave the file empty or remove its import from layout.tsx.
4. Convert the `<body>` of umicahi-clone/index.html into JSX, split into these components under src/components/, preserving class names and DOM structure EXACTLY:
   LoadOverlay, Header, MainVisual, News, Message, Service, Episode, Staff, Journal, Footer, FixedRecruitBnr.
5. src/app/page.tsx ('use client'): render `<div className="load" />` then `<div className="wrapper">` containing <Header/>, <MainVisual/>, a `<main>` with <News/><Message/><Service/><Episode/><Staff/><Journal/>, <Footer/>, then <FixedRecruitBnr/>. AFTER the markup, load the legacy scripts via next/script `strategy="afterInteractive"` IN THIS EXACT ORDER:
   /assets/js/jquery.min.js → /assets/js/slick.js → /assets/js/jquery.simpleTicker.js → /assets/js/functions.js → /assets/js/top.js
   Do NOT include barba.js, html5shiv.js, or any gtag/Google Analytics.
6. JSX correctness so the build passes: class→className, close void tags (<img/>, <source/>, <br/>), inline SVG `<use xlink:href="...">` → `<use xlinkHref="...">`, convert any inline style="" to style={{}} objects, remove HTML comments or convert to {/* */}.
7. Hydration safety: the dynamic containers (`.mainvisual .slide`, `.episode_list_inner`, `.news_inner`) become jQuery/slick-owned after the scripts run. Render their initial markup ONCE and never re-render them from React state. Keep all section components static (no useState that mutates those nodes). next/script with afterInteractive guarantees React has rendered the DOM before the plugins run.

MUST DO:
- Keep the original CSS the single source of truth; the output must visually match umicahi-clone EXACTLY at desktop (1440px) and mobile (390px).
- Ensure `npm run build` succeeds. Run it and fix any JSX/type errors until it passes.
- Report every file created/modified.

MUST NOT DO:
- Do NOT rewrite any styles to Tailwind or modify the original CSS files under public/assets/css/.
- Do NOT change any colors, text, or images yet — this is a faithful port. The いろどり rebrand is a separate later step.
- Do NOT ask the user any questions. If anything is ambiguous, state your assumption inline and proceed to produce the result.

OUTPUT FORMAT: (1) Summary of what you did, (2) list of files created/modified, (3) the exact result of `npm run build` (success or the errors and how you fixed them).
