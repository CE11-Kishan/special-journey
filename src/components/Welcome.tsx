'use client';

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

const FONT_WEIGHTS = {
  subtitle: { min: 100, max: 400, default: 100 },
  title: { min: 400, max: 900, default: 400 },
};

const renderText = (text: string, className: string, baseWeight: number = 400) => {
  return (
    [...text].map((char, index) => (
      <span
        key={`${char}-${index}`}
        className={className}
        style={{ fontVariationSettings: `"wght" ${baseWeight}` }}
      >
        {char === ' ' ? '\u00A0' : char}
      </span>
    ))
  );
}

const setUpTextHover = (container: HTMLElement, type: 'title' | 'subtitle') => {
  if (!container) return;

  const letters = container.querySelectorAll('span');
  const { min, max, default: base } = FONT_WEIGHTS[type];

  const animateLetter = (letter: HTMLSpanElement, weight: number, duration = 0.25) => {
    return gsap.to(letter, {
      duration,
      ease: "power2.out",
      fontVariationSettings: `"wght" ${weight}`,
    });
  };

  const handleMouseMove = (event: MouseEvent) => {
    const { left } = container.getBoundingClientRect();
    const mouseX = event.clientX - left;

    letters.forEach((letter: HTMLSpanElement) => {
      const { left: l, width: w } = letter.getBoundingClientRect();
      const distance = Math.abs(mouseX - (l - left + w / 2));
      const intensity = Math.exp(- (distance ** 2) / 20000);

      animateLetter(letter, min + (max - min) * intensity);
    });
  };

  const handleMouseLeave = () => letters.forEach((letter: HTMLSpanElement) => animateLetter(letter, base, 0.3));


  container.addEventListener('mousemove', handleMouseMove);
  container.addEventListener('mouseleave', handleMouseLeave);

  return () => {
    container.removeEventListener('mousemove', handleMouseMove);
    container.removeEventListener('mouseleave', handleMouseLeave);
  }
};

export default function Welcome() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useGSAP(() => {
    const titleCleanUp = setUpTextHover(titleRef.current as HTMLElement, 'title');
    const subtitleCleanUp = setUpTextHover(subtitleRef.current as HTMLElement, 'subtitle');

    return () => {
      titleCleanUp?.();
      subtitleCleanUp?.();
    };
  }, [])

  return (
    <section id='welcome'>
      <p ref={subtitleRef}>{renderText("Hey, I'm Kishan! Welcome to my", "text-3xl font-georama", 100)}</p>
      <h1 ref={titleRef} className="mt-7">{renderText("portfolio", "text-9xl italic font-georama")}</h1>

      <div className="small-screen">
        <p>
          This Portfolio is designed for desktop/tablet screen only.
        </p>
      </div>
    </section>
  );
}