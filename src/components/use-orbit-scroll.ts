import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function useOrbitScroll(count: number, paused: boolean) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ring = ref.current;
    if (!ring || paused) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const wheel = { degrees: 0 };
      const render = () => {
        ring.style.setProperty("--turn", wheel.degrees + "deg");
      };
      const turn = gsap.quickTo(wheel, "degrees", {
        duration: 0.46,
        ease: "power2.out",
        onUpdate: render,
      });

      // Snap the icons, never the page. A full pass through the hero
      // returns every link to its original place.
      let step = -1;
      const sync = (trigger: ScrollTrigger) => {
        const next = Math.round(trigger.progress * count);
        if (next === step) return;
        const angle = (360 * next) / count;
        if (step < 0) {
          wheel.degrees = angle;
          render();
        } else {
          turn(angle);
        }
        step = next;
      };
      const scroll = ScrollTrigger.create({
        start: 0,
        end: () => Math.max(300, ring.offsetWidth + 80),
        onUpdate: sync,
      });
      sync(scroll);

      // Keep a moving target under the finger until the tap is released.
      let held = false;
      const hold = () => {
        if (!turn.tween.isActive()) return;
        held = true;
        turn.tween.pause();
      };
      const release = () => {
        if (!held) return;
        held = false;
        turn.tween.resume();
      };
      ring.addEventListener("pointerdown", hold);
      window.addEventListener("pointerup", release);
      window.addEventListener("pointercancel", release);
      return () => {
        ring.removeEventListener("pointerdown", hold);
        window.removeEventListener("pointerup", release);
        window.removeEventListener("pointercancel", release);
        ring.style.removeProperty("--turn");
      };
    });
    return () => media.revert();
  }, [count, paused]);

  return ref;
}
