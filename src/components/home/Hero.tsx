import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { PortraitPlaceholder } from "@/components/site/PortraitPlaceholder";
import { heroImageUrl, heroVideoUrl } from "@/lib/media";
import { site } from "@/lib/site";
import { HeroSearch } from "./HeroSearch";

const EASE = [0.22, 1, 0.36, 1] as const;

function RevealLine({
  children,
  delay,
  reduce,
}: {
  children: React.ReactNode;
  delay: number;
  reduce: boolean;
}) {
  if (reduce) return <span className="block">{children}</span>;
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className="block"
        initial={{ y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const reduce = useReducedMotion() ?? false;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showVideo, setShowVideo] = useState(false);
  const [playing, setPlaying] = useState(true);

  // The clip waits until the page has loaded. Phones, data savers and visitors who
  // prefer reduced motion keep the photo.
  useEffect(() => {
    const saveData = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData || !window.matchMedia("(min-width: 768px)").matches) {
      setShowVideo(false);
      return;
    }
    const start = () => setShowVideo(true);
    if (document.readyState === "complete") {
      start();
      return;
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, [reduce]);

  // Decoding video off screen makes scrolling stutter.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !playing) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) void video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [showVideo, playing]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: EASE },
        };

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-navy pt-28 pb-24 text-background md:pb-28">
      <img
        src={heroImageUrl}
        alt={`The ${site.city} skyline at golden hour, reflected in the lake at Scissortail Park`}
        fetchPriority="high"
        decoding="async"
        width={2048}
        height={1152}
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      {showVideo ? (
        <video
          ref={videoRef}
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          src={heroVideoUrl}
          poster={heroImageUrl}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
        />
      ) : null}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-b from-navy/75 via-navy/45 to-navy/90"
      />

      <div className="container-site">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
          <div className="min-w-0">
            <motion.p className="eyebrow mb-6 text-background/85" {...fade(0.05)}>
              {site.agentName} · {site.tagline}
            </motion.p>
            <h1 className="type-display max-w-4xl">
              <RevealLine delay={0.1} reduce={reduce}>
                Find your fit
              </RevealLine>
              <RevealLine delay={0.2} reduce={reduce}>
                in <span className="serif-accent font-normal">{site.city}.</span>
              </RevealLine>
            </h1>
            <motion.p
              className="mt-6 max-w-xl text-lg text-background/90 md:text-xl"
              {...fade(0.4)}
            >
              Smart guidance for buying and selling, from search to keys.
            </motion.p>
          </div>

          <motion.aside
            aria-label={`Talk to ${site.agentFirstName}`}
            className="hidden rounded-[24px] bg-background/95 p-5 text-foreground lg:block"
            {...fade(0.55)}
          >
            <div className="flex items-center gap-4">
              <PortraitPlaceholder compact className="h-16 w-16 shrink-0 rounded-full" />
              <div className="min-w-0">
                <p className="font-bold tracking-tight">{site.agentName}</p>
                <p className="text-sm text-muted-foreground">
                  {site.brokerage} · {site.team}
                </p>
              </div>
            </div>
            <Button asChild className="mt-5 w-full">
              <Link to="/book">Talk to {site.agentFirstName}</Link>
            </Button>
          </motion.aside>
        </div>

        <motion.div className="mt-10 max-w-4xl" {...fade(0.5)}>
          <HeroSearch />
        </motion.div>

        <motion.aside
          aria-label={`Talk to ${site.agentFirstName}`}
          className="mt-5 flex items-center gap-4 rounded-[24px] bg-background/95 p-3 pr-4 text-foreground lg:hidden"
          {...fade(0.6)}
        >
          <PortraitPlaceholder compact className="h-14 w-14 shrink-0 rounded-full" />
          <div className="min-w-0 flex-1">
            <p className="leading-tight font-bold tracking-tight">{site.agentName}</p>
            <p className="mt-0.5 truncate text-sm text-muted-foreground">{site.brokerage}</p>
          </div>
          <Button asChild size="sm" className="shrink-0">
            <Link to="/book">Talk to {site.agentFirstName}</Link>
          </Button>
        </motion.aside>
      </div>

      {showVideo ? (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause background video" : "Play background video"}
          className="absolute right-5 bottom-16 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-background/40 bg-navy/40 text-background transition-colors duration-300 hover:border-background md:right-8"
        >
          {playing ? (
            <Pause className="size-4" aria-hidden="true" />
          ) : (
            <Play className="size-4" aria-hidden="true" />
          )}
        </button>
      ) : null}
    </section>
  );
}
