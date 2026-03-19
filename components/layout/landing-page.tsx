import Image from "next/image";
import { Facebook, Instagram, Twitter, Globe } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { ServicesSection } from "@/components/sections/services-section";
import { PricingSection } from "@/components/sections/pricing-section";

const socialIcons = [Facebook, Instagram, Twitter, Globe];
const brandLogos = [
  "POWERLIFT",
  "SPARTAN GYM",
  "FLEX LAB",
  "IRON CORE",
  "BEAST MODE",
  "FIT PRO",
];

export function LandingPage() {
  const marqueeItems = [...brandLogos, ...brandLogos];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0c0e12] text-white">
      <Image
        className="pointer-events-none absolute top-0 left-[7%] z-10 h-auto w-25 sm:left-28 sm:w-35 lg:left-38.5 lg:w-48.5"
        src="/images/image-1.png"
        alt=""
        width={194}
        height={194}
        priority
      />

      <div className="relative z-20 flex min-h-screen flex-col items-center pt-5">
        <SiteHeader />

        <main className="relative w-full flex-1">
          <section className="relative">
            <HeroSection />

            <aside
              className="absolute left-[5.21%] top-[5%] hidden h-[95%] lg:block"
              aria-label="social links"
            >
              <div className="absolute top-[calc(50%-530px)] left-4.5 flex h-67.5 w-px justify-center bg-[#95ef1c33]">
                <div className="w-0.75 rounded-[3px] bg-[#d5a310]" />
              </div>

              <div className="absolute -left-2 top-[calc(50%-224px)] inline-flex flex-col items-center gap-12">
                {socialIcons.map((Icon, index) => (
                  <a
                    key={index}
                    href="#"
                    className="inline-flex -rotate-90 text-[#d5a310] transition-opacity hover:opacity-80"
                    aria-label="social"
                  >
                    <Icon size={22} strokeWidth={2} />
                  </a>
                ))}
              </div>

              <div className="absolute top-[calc(50%+56px)] left-4.5 flex h-67.5 w-px justify-center bg-[#95ef1c33]">
                <div className="w-0.75 rounded-[3px] bg-[#d5a310]" />
              </div>
            </aside>

            <div className="relative z-30 h-22 overflow-hidden bg-[#d5a310]">
              <div className="marquee-track flex h-full w-max items-center gap-12 px-8">
                {marqueeItems.map((brand, index) => (
                  <div
                    key={`${brand}-${index}`}
                    className="inline-flex items-center gap-6"
                  >
                    <span className="text-sm font-semibold tracking-[0.18em] text-[#0c0e12] md:text-base">
                      {brand}
                    </span>
                    <span
                      className="h-2 w-2 rounded-full bg-[#0c0e12]/70"
                      aria-hidden
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>

          <AboutSection />
          <ServicesSection />
          <PricingSection />
        </main>
      </div>
    </div>
  );
}
