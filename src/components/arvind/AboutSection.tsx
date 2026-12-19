"use client";

import ContactButton from "./ContactButton";
import FadeIn from "./FadeIn";
import AnimatedText from "./AnimatedText";
import { usePortfolio } from "@/hooks/usePortfolio";

export default function AboutSection() {
  const { profile } = usePortfolio();

  return (
    <section
      id="about"
      className="min-h-screen scroll-mt-20 flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-20 relative"
    >
      <FadeIn delay={0.1} x={-80} y={0} duration={0.9} className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/decor/moon.png"
          alt="Moon icon"
          className="w-[120px] sm:w-[160px] md:w-[210px] h-auto"
        />
      </FadeIn>

      <FadeIn delay={0.25} x={-80} y={0} duration={0.9} className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/decor/shape.png"
          alt="3D object"
          className="w-[100px] sm:w-[140px] md:w-[180px] h-auto"
        />
      </FadeIn>

      <FadeIn delay={0.15} x={80} y={0} duration={0.9} className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/decor/lego.png"
          alt="Lego icon"
          className="w-[120px] sm:w-[160px] md:w-[210px] h-auto"
        />
      </FadeIn>

      <FadeIn delay={0.3} x={80} y={0} duration={0.9} className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/decor/group.png"
          alt="3D group"
          className="w-[130px] sm:w-[170px] md:w-[220px] h-auto"
        />
      </FadeIn>

      <div className="flex flex-col items-center gap-16 sm:gap-20 md:gap-24 max-w-6xl w-full relative z-10">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16 w-full">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight text-center w-full"
              style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
            >
              About me
            </h2>
          </FadeIn>

          <AnimatedText
            text={profile.bio}
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[1000px]"
            style={{
              fontSize: "clamp(1rem, 2vw, 1.35rem)",
              overflowWrap: "normal",
              wordBreak: "normal",
            }}
          />
        </div>

        <FadeIn delay={0.3} y={20}>
          <ContactButton href="#contact" />
        </FadeIn>
      </div>
    </section>
  );
}
