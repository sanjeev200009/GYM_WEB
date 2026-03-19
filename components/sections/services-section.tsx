import Image from "next/image";

type Service = {
  name: string;
  icon: string;
  description: string;
};

const services: Service[] = [
  {
    name: "Aerobic",
    icon: "/images/service-aerobic.svg",
    description:
      "Our certified personal trainers are dedicated to helping you achieve your fitness goals effectively.",
  },
  {
    name: "Training",
    icon: "/images/service-training.svg",
    description:
      "Our certified personal trainers are dedicated to helping you achieve your fitness goals effectively.",
  },
  {
    name: "Yoga",
    icon: "/images/service-yoga.svg",
    description:
      "Our certified personal trainers are dedicated to helping you achieve your fitness goals effectively.",
  },
  {
    name: "Cycling",
    icon: "/images/service-cycling.svg",
    description:
      "Our certified personal trainers are dedicated to helping you achieve your fitness goals effectively.",
  },
];

export function ServicesSection() {
  return (
    <section className="w-full overflow-hidden bg-[#0c0e12] px-4 py-12 md:py-16">
      <div className="mx-auto flex w-full max-w-310 flex-col items-center gap-12">
        <div className="flex w-full flex-col items-center gap-6">
          <div className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 px-4 py-0.5">
            <span className="h-2 w-2 rounded-sm bg-[#d5a310]" />
            <span className="text-base text-[#d5a310]">Services</span>
          </div>

          <h2 className="text-center text-[clamp(32px,4.5vw,56px)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#d3d3d3]">
            Best Services Tailored
            <br />
            To Your Needs
          </h2>
        </div>

        <div className="grid w-full grid-cols-1 gap-7.5 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.name}
              className="flex flex-col rounded-2xl border border-white/10 bg-[#0c0e12] p-6 transition-colors duration-300 hover:border-[#d5a310]/40"
            >
              <div className="mb-6 flex h-20.5 w-20.5 items-center justify-center">
                <Image
                  src={service.icon}
                  alt={service.name}
                  width={82}
                  height={82}
                  className="h-20.5 w-20.5 object-contain"
                />
              </div>

              <h3 className="mb-3 text-[clamp(22px,2.5vw,32px)] font-semibold leading-[1.1] text-white">
                {service.name}
              </h3>

              <p className="text-base leading-relaxed text-white">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}