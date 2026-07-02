"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const slides = [
  {
    image: "/assets/store-environment-reception.png",
    label: "接待等候区",
    eyebrow: "01 / Reception",
    title: "接待等候区",
    copy: "温润石材、木质陈列与半透玻璃，进店第一眼就把节奏放慢。",
    alt: "中国高端宠物洗护店的接待与等候区，暖色石材前台、木质陈列和玻璃隔断",
  },
  {
    image: "/assets/store-environment-wash.png",
    label: "独立洗护区",
    eyebrow: "02 / Wash suite",
    title: "独立洗护区",
    copy: "玻璃分隔、止滑地面和专业洗护设备，让清洁流程更可控。",
    alt: "中国高端宠物洗护店的独立洗护区，玻璃洗浴间、专业浴缸和整洁护理台",
  },
  {
    image: "/assets/store-environment-care.png",
    label: "安静护理区",
    eyebrow: "03 / Calm care",
    title: "安静护理区",
    copy: "低噪吹干、柔和灯光和独立休息位，照顾敏感宠物的恢复时间。",
    alt: "中国高端宠物洗护店的安静护理与吹干休息区，独立休息位和柔和灯光",
  },
];

export function EnvironmentCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const timerRef = useRef<number | null>(null);

  const showSlide = (index: number) => {
    setActiveIndex((index + slides.length) % slides.length);
  };

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startTimer = useCallback(() => {
    stopTimer();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    timerRef.current = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % slides.length);
    }, 5200);
  }, [stopTimer]);

  const handleManualChange = (index: number) => {
    showSlide(index);
    startTimer();
  };

  useEffect(() => {
    startTimer();
    return stopTimer;
  }, [startTimer, stopTimer]);

  return (
    <div
      className="relative min-h-[520px] overflow-hidden rounded-lg bg-[#102f31] shadow-[0_22px_60px_rgba(23,43,44,0.16)] max-md:min-h-[430px] max-sm:min-h-[380px]"
      aria-label="店内环境轮播"
      onMouseEnter={stopTimer}
      onMouseLeave={startTimer}
      onFocus={stopTimer}
      onBlur={startTimer}
    >
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <article
            key={slide.title}
            className={`absolute inset-0 transition-opacity duration-700 ${
              index === activeIndex ? "z-[1] opacity-100" : "opacity-0"
            }`}
            aria-label={slide.label}
          >
            <Image className="object-cover" src={slide.image} alt={slide.alt} fill sizes="(max-width: 1120px) 100vw, 1120px" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,47,49,0.72),rgba(16,47,49,0.18)_56%,transparent),linear-gradient(0deg,rgba(16,47,49,0.72),transparent_42%)]" />
            <div className="absolute bottom-[clamp(24px,5vw,48px)] left-[clamp(22px,5vw,54px)] z-[2] w-[min(430px,calc(100%_-_44px))] text-white max-md:bottom-[76px] max-sm:left-[18px] max-sm:w-[calc(100%_-_36px)]">
              <span className="mb-3 block text-[13px] font-black uppercase text-[#bce8df]">{slide.eyebrow}</span>
              <h3 className="mb-3 text-[clamp(30px,5vw,52px)] leading-[1.08]">{slide.title}</h3>
              <p className="mb-0 text-[17px] leading-[1.75] text-white/80 max-sm:text-[15px]">{slide.copy}</p>
            </div>
          </article>
        ))}
      </div>
      <button
        className="absolute left-[18px] top-1/2 z-[3] grid h-[46px] w-[46px] -translate-y-1/2 place-items-center rounded-full border border-white/60 bg-white/20 text-[34px] leading-none text-white backdrop-blur transition hover:scale-105 hover:bg-white/30 focus-visible:outline-none max-md:top-auto max-md:bottom-[18px] max-md:left-[22px] max-md:h-[42px] max-md:w-[42px] max-md:translate-y-0"
        type="button"
        aria-label="查看上一张店内环境"
        onClick={() => handleManualChange(activeIndex - 1)}
      >
        ‹
      </button>
      <button
        className="absolute right-[18px] top-1/2 z-[3] grid h-[46px] w-[46px] -translate-y-1/2 place-items-center rounded-full border border-white/60 bg-white/20 text-[34px] leading-none text-white backdrop-blur transition hover:scale-105 hover:bg-white/30 focus-visible:outline-none max-md:top-auto max-md:bottom-[18px] max-md:left-[74px] max-md:right-auto max-md:h-[42px] max-md:w-[42px] max-md:translate-y-0"
        type="button"
        aria-label="查看下一张店内环境"
        onClick={() => handleManualChange(activeIndex + 1)}
      >
        ›
      </button>
      <div className="absolute bottom-[clamp(24px,5vw,46px)] right-[clamp(22px,5vw,52px)] z-[3] flex gap-2.5 max-md:bottom-8 max-md:right-[22px]" aria-label="选择店内环境图片">
        {slides.map((slide, index) => (
          <button
            key={slide.label}
            className={`h-3 w-3 cursor-pointer rounded-full border border-white/60 p-0 backdrop-blur ${
              index === activeIndex ? "border-[#f47f64] bg-[#f47f64]" : "bg-white/20"
            }`}
            type="button"
            aria-label={`查看${slide.label}`}
            onClick={() => handleManualChange(index)}
          />
        ))}
      </div>
    </div>
  );
}

