# UMICAHI トップページ 完全コピー（静的ミラー）

`https://umicahi.com/` のトップページを、元のHTML/CSS/JS/画像ごと丸ごと複製した静的サイト。
React再構築ではなく**元アセットをそのまま使う**ことで pixel-perfect を保証している。

## 起動方法

```bash
bash serve.sh          # → http://127.0.0.1:9234/
bash serve.sh 8080     # ポート変更したい場合
```

ブラウザで `http://127.0.0.1:9234/` を開く。

## 構成

```
index.html              元トップページのHTML（GAタグのみ除去）
assets/
  css/   common.css top.css init.css slick.css slick-theme.css
  img/   common/ top/   元画像（@2x・SP版含む）
  js/    jquery / slick / simpleTicker / functions / top.js
journal/wp-content/...  ブログ最新記事のサムネイル画像
serve.sh                ローカル配信スクリプト
```

## 再現できている挙動

- ローディングアニメーション（`.load` の fadeOut）
- ヒーローの slick スライダー（3枚フェード自動再生）
- 「大切なお知らせ」の simpleTicker
- EPISODE 横スライダー
- スクロール連動の fade-in アニメーション
- レスポンシブ（PC 1440 / SP 390 とも検証済み・元と完全一致）

## 制限・注意

- **トップページのみ**のコピー。`/about/` `/service/` 等のナビリンクはクリックすると 404（他ページは未取得）。
- **ネット接続が必要**: Google Fonts（Noto Sans JP / Poppins / Ubuntu）と barba.js を元サイト同様 CDN から読み込む。完全オフライン化は未対応。
- 著作権はオーナー（ユーザー）確認済み。
