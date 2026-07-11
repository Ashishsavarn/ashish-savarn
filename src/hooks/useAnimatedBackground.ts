import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function useHeroAnimation() {
  useGSAP(() => {
    const tl = gsap.timeline({
      defaults: {
        ease: "power3.out",
      },
    });

    tl.from(".hero-name-top", {
      x: -250,
      opacity: 0,
      duration: 1,
    })

      .from(
        ".hero-name-bottom",
        {
          x: 250,
          opacity: 0,
          duration: 1,
        },
        "-=0.8"
      )

      .from(
        ".hero-image",
        {
          opacity: 0,
          y: 120,
          scale: 0.9,
          duration: 1,
        },
        "-=0.7"
      )

      .from(
        ".hero-info",
        {
          opacity: 0,
          y: 40,
          duration: 0.8,
          stagger: 0.15,
        },
        "-=0.5"
      )

      .from(
        ".hero-buttons",
        {
          opacity: 0,
          y: 30,
          duration: 0.6,
        },
        "-=0.4"
      );
  });
}