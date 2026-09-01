# UMICAHI トップページ クローン進捗

- **対象**: https://umicahi.com/ （トップページのみ / pixel-perfect / pure emulation）
- **出力先プロジェクト**: `~/Workspace/website-cloner`（Next.js 16 + React 19 + Tailwind v4 + shadcn）
- **ブラウザ**: playwright-cli セッション `-s=umicahi`（headed）。eval は JSON 返却、`screenshot --full-page` 可
- **権利**: ユーザーより著作権クリア確認済み（2026-06-05 深夜、無人実行依頼）

## ページ概要
画像主体の企業サイト（熊本市の訪問看護・リハビリ・介護ステーション）。見出しの多くが画像化テキスト。
desktop ページ高さ 7312px @1440。

## セクション topology（上→下）
1. **Header** (sticky?) — ロゴ + ナビ(About/Service/Episode/Staff/Blog) + お問い合わせ
2. **Hero** — 画像スライダー(3枚) + キャッチコピー画像「一対一のおつきあい。それが、すべてのはじまり。」
3. **News（大切なお知らせ）** — お知らせリンク
4. **About intro（一対一で、人生と向き合いたい。）** — 見出し画像 + 本文3段 + 「UMICAHIについて」ボタン + 画像
5. **Service（UMICAHIの医療介護サービス）** — 画像 + 見出し + 本文 + 「サービスの詳細へ」
6. **Episode（UMICAHI EPISODE）** — 見出し + 本文 + エピソード画像スライダー
7. **Staff（UMICAHIのスタッフ）** — 見出し + 本文 + 「スタッフ紹介ページへ」
8. **Journal（UMICAHI JOURNAL / Blog）** — 見出し + 最新3記事 + 「一覧ページへ」
9. **Footer** — CONTACT(TEL 096-285-3664) / 関連サービスバナー(付添・RECRUIT) / ACCESS(2施設) / ロゴ + SNS5種 + フッターナビ + © 2026 UMICAHI Inc.
10. **Floating** — RECRUIT バナー

## 方針転換（重要）
元サイトは静的サイト（common.css/top.css + 画像 + jQuery/slick）。React再構築より
「元アセットを丸ごとミラー」が最も完全かつ pixel-perfect。→ 静的ミラー `umicahi-clone/` を主成果物とした。
（website-cloner の Next.js テンプレは未使用。React移植は誤差リスク大のため見送り、朝にユーザー相談）

## フェーズ進捗（完了）
- [x] アセット 121/123 DL（13MB → umicahi-clone/assets, js, journal）
      失敗2 = blog_thumbnail.jpg(元サイトも404・未使用) / html5shiv.js(IE8専用・現代ブラウザ無視)
- [x] init.css / slick.css / slick-theme.css 追加DL（common.css の @import 経由・当初見落とし）
- [x] index.html 配置（home-raw.html）+ 廃止GA(gtag)除去
- [x] ローカルサーバー: `bash umicahi-clone/serve.sh`（port 9234, 127.0.0.1）
- [x] desktop 1440 比較 → 完全一致
- [x] mobile 390 比較 → 完全一致（高さ両方 9222px）
- [ ] 朝の報告（会話で実施）

## 既知の仕様・制限
- トップページのみ。/about/ 等の内部リンクはクリックで404（トップ単体コピーのため）
- Google Fonts(Noto Sans JP/Poppins/Ubuntu)・barba.js は CDN 参照 → 表示にネット接続必要（元と同条件）
- ヒーロー/EPISODE は slick、お知らせは simpleTicker、各セクションは scroll連動 fade で正常動作

## 技術メモ（ハマりどころ）
- **Bashツールのループ/複数行スクリプトは PATH が無効**になり curl/mkdir 等が command not found（exit 127）。
  → スクリプト冒頭で `export PATH="/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"` 必須。
- foreground sleep はブロックされる → playwright `eval "async()=>{await new Promise(r=>setTimeout(r,N))...}"` で待機。
- ポート8123はユーザーの別サーバー使用中 → クローンは9234。
- playwright セッション: 元サイト=`umicahi` / クローン=`umiclone`。
- fade は親opacity強制では子が出ない → 実スクロールで自然発火させてから撮影。
