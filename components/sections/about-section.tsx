import { Button } from "@/components/ui/button";

const stats = [
  { value: "500+", label: "Active Members" },
  { value: "20+", label: "Expert Trainers" },
  { value: "10+", label: "Years Experience" },
  { value: "50+", label: "Fitness Classes" },
];

const features = [
  "State-of-the-art equipment & facilities",
  "Personalized training programs",
  "Nutritional guidance & meal plans",
  "24/7 access for all members",
];

export function AboutSection() {
  return (
    <section className="w-full bg-[#0c0e12] px-4 py-16 md:py-24">
      <div className="mx-auto max-w-323">
        <div className="mb-6 flex justify-center">
          <div className="inline-flex items-center justify-center rounded-[30px] border border-solid border-[#fcfcfc29] px-4 py-0.5">
            <span className="text-center text-sm font-normal leading-[25.6px] whitespace-nowrap text-[#d5a310] sm:text-base">
              About Us
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative order-2 flex justify-center lg:order-1 lg:justify-start">
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="h-[60%] w-[70%] rounded-full bg-[#d5a310] opacity-20 blur-[120px]" />
            </div>

            <div className="relative w-full max-w-135">
              <div className="absolute -top-3 -left-3 h-24 w-24 rounded-tl-lg border-t-2 border-l-2 border-[#d5a310]" />
              <div className="absolute -right-3 -bottom-3 h-24 w-24 rounded-br-lg border-r-2 border-b-2 border-[#d5a310]" />

              <div
                className="relative w-full overflow-hidden rounded-xl bg-[url('/images/hero-thumb.png')] bg-cover bg-center"
                style={{ aspectRatio: "688 / 659" }}
              />
            </div>
          </div>

          <div className="order-1 flex flex-col items-start gap-6 lg:order-2">
            <h2
              className="font-semibold leading-[1.15] tracking-[-0.5px] text-white"
              style={{ fontSize: "clamp(32px, 4vw, 56px)" }}
            >
              We Are More Than
              <br />
              <span className="text-[#d5a310]">Just a Gym</span>
            </h2>

            <p className="max-w-130 text-base leading-[1.75] text-white/70">
              At our fitness center, we believe every person has the potential
              to conquer their limits. Whether you&apos;re just starting out or a
              seasoned athlete, we provide the tools, expertise, and community
              to help you reach your goals and transform your life.
            </p>

            <ul className="flex w-full flex-col gap-3">
              {features.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#d5a310] bg-[#d5a310]/20">
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path
                        d="M1 4L3.5 6.5L9 1"
                        stroke="#d5a310"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <span className="text-sm leading-6 text-white/80 sm:text-base">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            <Button className="mt-2">Learn More</Button>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-6 md:mt-20 md:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center gap-1 rounded-xl border border-[#fcfcfc14] bg-white/3 p-6 transition-colors hover:border-[#d5a310]/40"
            >
              <span
                className="font-semibold leading-tight text-[#d5a310]"
                style={{ fontSize: "clamp(28px, 3.5vw, 44px)" }}
              >
                {stat.value}
              </span>
              <span className="text-center text-sm leading-6 text-white/60 sm:text-base">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
