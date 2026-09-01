"use client";

import { useEffect, useRef } from "react";
import {
  Episode,
  FixedRecruitBnr,
  Footer,
  Header,
  Journal,
  LoadOverlay,
  MainVisual,
  Message,
  News,
  Service,
  Staff,
} from "@/components/umicahi-top";

export default function Home() {
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;

    const load = (src: string) =>
      new Promise<void>((resolve, reject) => {
        const s = document.createElement("script");
        s.src = src;
        s.async = false;
        s.onload = () => resolve();
        s.onerror = () => reject(new Error(`failed to load ${src}`));
        document.body.appendChild(s);
      });

    (async () => {
      try {
        await load("/assets/js/jquery.min.js");
        await load("/assets/js/slick.js");
        await load("/assets/js/jquery.simpleTicker.js");
        await load("/assets/js/functions.js");
        await load("/assets/js/top.js");
      } catch (e) {
        console.error("legacy script load failed", e);
      }
    })();
  }, []);

  return (
    <>
      <LoadOverlay />
      <div className="wrapper">
        <Header />
        <MainVisual />
        <main>
          <News />
          <Message />
          <Service />
          <Episode />
          <Staff />
          <Journal />
        </main>
        <Footer />
        <FixedRecruitBnr />
      </div>
    </>
  );
}
