"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Home() {
  const textRef = useRef<HTMLHeadingElement | null>(null);
  const carRef = useRef<HTMLImageElement | null>(null);
  const statsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Text animation
    if (textRef.current) {
      gsap.from(textRef.current.children, {
        opacity: 0,
        y: 50,
        stagger: 0.05,
      });
    }

    // Stats animation
    if (statsRef.current) {
      gsap.from(statsRef.current.children, {
        opacity: 0,
        y: 30,
        stagger: 0.2,
        delay: 0.5,
      });
    }

    // Car starting position
    if (carRef.current) {
      gsap.set(carRef.current, { x: 0 });
    }

    // Scroll animation
    const handleScroll = () => {
      const scroll = window.scrollY;

      if (carRef.current) {
        gsap.to(carRef.current, {
          x: scroll * 1.2,
    
          duration: 0.2,
          ease: "power2.out",
        });
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div style={{ height: "200vh", background: "black", color: "white" }}>
      
      <div
        style={{
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        
        {/* Heading */}
        <h1 ref={textRef} style={{ letterSpacing: "8px", fontSize: "32px" }}>
          {"WELCOME ITZ FIZZ".split("").map((char, i) => (
            <span key={i} style={{ display: "inline-block" }}>
              {char}
            </span>
          ))}
        </h1>

        {/* Stats */}
        <div ref={statsRef} style={{ marginTop: "20px" }}>
          <p style={{ fontSize: "18px" }}>🔥 90% Growth</p>
          <p style={{ fontSize: "18px" }}>👥 120 Clients</p>
          <p style={{ fontSize: "18px" }}>⚡ Fast Service</p>
        </div>

        {/* Car */}
        <div style={{ width: "100%", marginTop: "40px" }}>
          <img
            ref={carRef}
            src="/car4.png"
            width={180}
            style={{ position: "relative", left: "0px" }}
          />
        </div>

      </div>
      <div
      
        style={{
          height: "100vh",
          background: "#111",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <h2>About This Animation</h2>
        <p>This is a scroll-based animation using GSAP.</p>
      </div>

    </div>
  );
}