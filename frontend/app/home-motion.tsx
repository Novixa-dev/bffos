"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";

const directions = ["right", "left", "bottom", "top"] as const;
type Direction = (typeof directions)[number];
type PendingReveal = { visible: () => boolean; play: (delay: number) => void; group?: Element };
type ObservedCard = { group: Element; visible: boolean; timer?: number };
const scrollPause = 160;
const cardStagger = 95;
const visibilityThreshold = 0.15;

export function HomeMotion() {
  useEffect(() => {
    const home = document.getElementById("home-main");
    if (!home) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia(home);
    let statsCounted = false;
    motion.add(
      {
        animate: "(prefers-reduced-motion: no-preference)",
        compact: "(max-width: 680px)",
      },
      (context) => {
        const { conditions } = context;
        if (!conditions?.animate) return;

        const horizontalOffset = conditions.compact ? 10 : 18;
        const verticalOffset = conditions.compact ? 12 : 22;
        const cardTravel = conditions.compact ? 3.5 : 4;
        const offsets = {
          right: { x: horizontalOffset, y: 0 },
          left: { x: -horizontalOffset, y: 0 },
          bottom: { x: 0, y: verticalOffset },
          top: { x: 0, y: -verticalOffset },
        };
        const ease = "power2.inOut";
        const pending = new Map<Element, PendingReveal>();
        let pauseTimer: number | undefined;

        function playAfterScroll(position: number) {
          pauseTimer = undefined;
          if (window.scrollY !== position) {
            scheduleAfterScroll();
            return;
          }
          const groupDelays = new Map<Element, number>();
          for (const { visible, play, group } of pending.values()) {
            if (!visible()) continue;
            const delay = group ? groupDelays.get(group) ?? 0 : 0;
            play(delay);
            if (group) groupDelays.set(group, delay + cardStagger);
          }
          pending.clear();
        }

        function scheduleAfterScroll() {
          window.clearTimeout(pauseTimer);
          const position = window.scrollY;
          pauseTimer = pending.size ? window.setTimeout(() => playAfterScroll(position), scrollPause) : undefined;
        }

        function playInView(element: Element, animation: gsap.core.Animation) {
          let played = false;

          function play() {
            played = true;
            animation.play();
          }

          function update(trigger: ScrollTrigger) {
            if (played) return;
            if (!trigger.isActive) {
              pending.delete(element);
              return;
            }

            if (trigger.scroll() === 0 && !ScrollTrigger.isScrolling()) {
              pending.delete(element);
              play();
              return;
            }

            pending.set(element, { visible: () => trigger.isActive, play });
            scheduleAfterScroll();
          }

          ScrollTrigger.create({
            trigger: element,
            start: "top 86%",
            end: "bottom 14%",
            onToggle: update,
            onRefresh: update,
          });
        }

        window.addEventListener("scroll", scheduleAfterScroll, { capture: true, passive: true });
        const stats = home.querySelector("[data-motion-count]");
        const counters = Array.from(stats?.querySelectorAll<HTMLElement>("[data-stat-value]") ?? [], (element) => ({
          element,
          target: Number(element.dataset.statValue),
        }));

        function renderCounters(progress: number) {
          for (const { element, target } of counters) {
            const value = `${Math.floor(target * progress)}+`;
            if (element.textContent !== value) element.textContent = value;
          }
        }

        if (stats && counters.length && !statsCounted) {
          const count = { progress: 0 };
          renderCounters(0);
          const animation = gsap.to(count, {
            progress: 1,
            duration: 1.6,
            ease: "power1.out",
            paused: true,
            onUpdate: () => renderCounters(count.progress),
            onComplete: () => { statsCounted = true; },
          });
          playInView(stats, animation);
        }

        const hero = home.querySelector("[data-motion='hero-copy']");
        if (hero) {
          const intro = gsap.timeline({ defaults: { ease }, paused: true })
            .from(hero.children, {
              ...offsets.right,
              opacity: 0.7,
              duration: 0.9,
              stagger: 0.13,
              immediateRender: false,
              clearProps: "transform,opacity",
            })
            .from(home.querySelectorAll("[data-motion='hero-photo']"), {
              ...offsets.left,
              opacity: 0.75,
              duration: 1.06,
              stagger: 0.13,
              immediateRender: false,
              clearProps: "transform,opacity",
            }, "<0.2");
          playInView(hero, intro);
        }

        function getDirection(element: Element): Direction {
          return directions.find((direction) => direction === element.getAttribute("data-motion-from")) ?? "top";
        }

        function reveal(target: Element, direction: Direction, travel = 1) {
          return gsap.from(target, {
            x: offsets[direction].x * travel,
            y: offsets[direction].y * travel,
            opacity: 0.65,
            duration: travel === 1 ? 0.82 : 0.98,
            ease,
            paused: true,
            immediateRender: false,
            clearProps: "transform,opacity",
          });
        }

        home.querySelectorAll("[data-motion='reveal']").forEach((element) => {
          playInView(element, reveal(element, getDirection(element)));
        });

        const cards = new Map<Element, ObservedCard>();
        const cardObserver = new IntersectionObserver((entries) => {
          for (const entry of entries) {
            const card = cards.get(entry.target);
            if (!card) continue;

            card.visible = entry.isIntersecting && entry.intersectionRatio >= visibilityThreshold;
            if (!card.visible) {
              pending.delete(entry.target);
              window.clearTimeout(card.timer);
              card.timer = undefined;
            } else if (card.timer === undefined) {
              pending.set(entry.target, {
                group: card.group,
                visible: () => card.visible && entry.target.isConnected,
                play: (delay) => {
                  card.timer = window.setTimeout(() => {
                    if (!card.visible || !entry.target.isConnected) return;
                    cardObserver.unobserve(entry.target);
                    context.add(() => reveal(entry.target, getDirection(card.group), cardTravel).play());
                  }, delay);
                },
              });
            }
          }
          scheduleAfterScroll();
        }, { rootMargin: "-48px 0px", threshold: visibilityThreshold });

        function watchCards(elements: Iterable<Element>, group: Element) {
          for (const element of elements) {
            if (cards.has(element)) continue;
            cards.set(element, { group, visible: false });
            cardObserver.observe(element);
          }
        }

        home.querySelectorAll("[data-motion='grid']").forEach((grid) => {
          watchCards(grid.children, grid);
        });

        const dynamicGroups = home.querySelectorAll("[data-motion='cards']");
        const dynamicObserver = new MutationObserver(() => {
          for (const [element, card] of cards) {
            if (element.isConnected) continue;
            cardObserver.unobserve(element);
            window.clearTimeout(card.timer);
            pending.delete(element);
            cards.delete(element);
          }
          dynamicGroups.forEach((group) => watchCards(group.querySelectorAll("article"), group));
        });
        dynamicGroups.forEach((group) => {
          watchCards(group.querySelectorAll("article"), group);
          dynamicObserver.observe(group, { childList: true, subtree: true });
        });

        return () => {
          renderCounters(1);
          pending.clear();
          window.clearTimeout(pauseTimer);
          window.removeEventListener("scroll", scheduleAfterScroll, true);
          cardObserver.disconnect();
          dynamicObserver.disconnect();
          for (const card of cards.values()) window.clearTimeout(card.timer);
        };
      },
    );

    return () => motion.revert();
  }, []);

  return null;
}
