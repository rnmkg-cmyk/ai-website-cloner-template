import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "訪問看護ステーション いろどり ｜ あなたの人生に、彩りを。",
  description:
    "福岡県宗像市の訪問看護ステーション いろどり。看護師・PT・OTがご自宅へ訪問し、看護・リハビリ・こころのケアでその人らしい暮らしを支えます。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&family=Noto+Serif+JP:wght@500;600;700&family=Zen+Maru+Gothic:wght@500;700;900&display=swap"
        />
        <link rel="stylesheet" href="/assets/css/common.css" />
        <link rel="stylesheet" href="/assets/css/top.css" />
        <link rel="stylesheet" href="/assets/css/irodori.css" />
      </head>
      <body className="top">{children}</body>
    </html>
  );
}
