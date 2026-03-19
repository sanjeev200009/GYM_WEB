import Image from "next/image";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative flex w-full flex-col items-center overflow-hidden px-4 pb-0 pt-[60px] md:px-6 md:pt-[100px]">
      <div className="inline-flex rounded-full border border-white/15 px-4 py-1 text-sm text-[#d5a310] sm:text-base">
        Conquer Your Limits
      </div>

      <h1 className="mt-4 text-center text-[clamp(36px,6vw,80px)] font-semibold leading-[1.14] tracking-[-0.02em] text-white">
        Fuel Your Passion
        <br />
        for Fitness
      </h1>

      <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-3 md:mt-10">
        <Button>About Us</Button>
        <Button variant="outline">Learn More</Button>
      </div>

      <div
        className="pointer-events-none absolute bottom-[170px] left-1/2 z-0 h-[121px] w-[min(905px,90vw)] -translate-x-1/2 bg-[#d5a310] blur-[100px]"
        aria-hidden
      />

      <div
        className="pointer-events-none absolute inset-x-0 bottom-[2%] z-0 h-52 w-full bg-cover bg-center bg-no-repeat opacity-100 sm:h-60 lg:h-72"
        style={{ backgroundImage: "url('/images/hero-line-shape.png')" }}
        aria-hidden
      />

      <div className="relative z-10 mt-8 w-full max-w-[688px] md:mt-9">
        <Image
          src="/images/hero-thumb.png"
          alt="Athlete lifting dumbbells"
          width={688}
          height={659}
          className="h-auto w-full"
          priority
        />
      </div>
    </section>
  );
}
