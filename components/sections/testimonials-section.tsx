const GREEN = "#95EF1C";

type Testimonial = {
  id: string;
  name: string;
  role: string;
  avatar: string;
  quote: string;
};

const allTestimonials: Testimonial[] = [
  {
    id: "robot-fox",
    name: "Robot Fox",
    role: "IG Influencer",
    avatar: "https://i.pravatar.cc/56?img=11",
    quote:
      "\"I've been using this fitness website for three months now, and I couldn't be happier with the results. The workouts are challenging yet achievable, and the nutrition guidance has really helped me improve my eating habits. The best part is the supportive community - it feels like we're all in this together!\"",
  },
  {
    id: "jhon-doe-1",
    name: "Jhon Doe",
    role: "Student",
    avatar: "https://i.pravatar.cc/56?img=33",
    quote:
      "\"I've tried several fitness programs in the past, but none have been as effective as this one. The personalized training plans have helped me plateaus.\"",
  },
  {
    id: "annick-leo",
    name: "Annick Leo",
    role: "Businessmen",
    avatar: "https://i.pravatar.cc/56?img=47",
    quote:
      "\"I've been using this fitness website for three months now, and I couldn't be happier with the results. The workouts are challenging yet achievable, and the nutrition guidance has really helped me improve my eating habits.\"",
  },
  {
    id: "rohit-sharma-1",
    name: "Rohit Sharma",
    role: "Businessmen",
    avatar: "https://i.pravatar.cc/56?img=52",
    quote:
      "\"I've tried several fitness programs in the past, but none have been as effective as this one. The personalized training plans have helped me plateaus.\"",
  },
  {
    id: "jhon-doe-2",
    name: "Jhon Doe",
    role: "Student",
    avatar: "https://i.pravatar.cc/56?img=60",
    quote:
      "\"I've tried several fitness programs in the past, but none have been as effective as this one. The personalized training plans have helped me break through plateaus.\"",
  },
  {
    id: "rohit-sharma-2",
    name: "Rohit Sharma",
    role: "Businessmen",
    avatar: "https://i.pravatar.cc/56?img=57",
    quote:
      "\"The workouts are challenging yet achievable, and the nutrition guidance has really helped me improve my eating habits. The best part is the supportive community!\"",
  },
];

function TestimonialCard({ name, role, avatar, quote }: Testimonial) {
  return (
    <div
      className="w-full flex-shrink-0 rounded-[20px] p-6"
      style={{
        background: "rgba(149, 239, 28, 0.08)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        border: "1px solid rgba(149, 239, 28, 0.22)",
        boxShadow:
          "0 4px 30px rgba(149, 239, 28, 0.08), inset 0 1px 0 rgba(149, 239, 28, 0.15)",
      }}
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <img
            src={avatar}
            alt={name}
            className="h-[50px] w-[50px] flex-shrink-0 rounded-full object-cover"
            style={{ border: "2px solid rgba(149, 239, 28, 0.4)" }}
          />
          <div className="flex flex-col">
            <span
              className="text-[16px] font-semibold leading-[22px]"
              style={{ color: GREEN }}
            >
              {name}
            </span>
            <span className="text-[13px] leading-[18px] text-[#d3d3d3]">
              {role}
            </span>
          </div>
        </div>

        <p className="text-[14px] leading-[22px] text-[#e8e8e8]">{quote}</p>
      </div>
    </div>
  );
}

function ScrollColumn({ cards, duration }: { cards: Testimonial[]; duration: string }) {
  const doubled = [...cards, ...cards];

  return (
    <div className="flex-1 overflow-hidden" style={{ height: "540px" }}>
      <div
        className="animate-scroll-up flex flex-col gap-4"
        style={{ ["--scroll-duration" as string]: duration } as React.CSSProperties}
      >
        {doubled.map((t, index) => (
          <TestimonialCard
            key={`${t.id}-${index}`}
            id={t.id}
            name={t.name}
            role={t.role}
            avatar={t.avatar}
            quote={t.quote}
          />
        ))}
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  const col1 = [allTestimonials[0], allTestimonials[1]];
  const col2 = [allTestimonials[2], allTestimonials[3]];
  const col3 = [allTestimonials[4], allTestimonials[5]];

  return (
    <div className="relative flex w-full flex-col gap-12">
      <div className="flex w-full items-start justify-between gap-8">
        <div className="flex flex-col gap-4">
          <div className="inline-flex w-fit items-center gap-1.5 rounded-[30px] border border-[rgba(252,252,252,0.16)] px-[17px] py-[3px]">
            <div className="h-2 w-2 flex-shrink-0 rounded-[8px] bg-[#d5a310]" />
            <span className="text-[16px] leading-[25.6px] whitespace-nowrap text-[#d5a310]">
              Testimonials
            </span>
          </div>

          <h2 className="max-w-[490px] text-[56px] leading-[67.2px] font-semibold tracking-[-1px] text-white">
            What Our Customers Say&apos;s About Us
          </h2>
        </div>

        <div className="min-w-[260px] max-w-[300px] pt-1 flex flex-col items-end justify-between gap-6">
          <p className="text-right text-[16px] leading-[25.6px] text-[#d3d3d3]">
            The workouts are challenging yet achievable, and the nutrition
            guidance has really helped me improve my eating habits.
          </p>
          <button className="cursor-pointer rounded-[40px] bg-[#d5a310] px-8 py-[12px] transition-colors hover:bg-[#c49200]">
            <span className="text-[16px] leading-[24px] font-semibold whitespace-nowrap text-[#0c0e12]">
              View All
            </span>
          </button>
        </div>
      </div>

      <div
        className="flex w-full gap-5"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)",
        }}
      >
        <ScrollColumn cards={col1} duration="14s" />
        <ScrollColumn cards={col2} duration="18s" />
        <ScrollColumn cards={col3} duration="16s" />
      </div>
    </div>
  );
}