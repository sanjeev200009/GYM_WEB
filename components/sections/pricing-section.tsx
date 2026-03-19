import { Button } from "@/components/ui/button";

type PricingPlan = {
  id: string;
  name: string;
  description: string;
  price: string;
  featured?: boolean;
  features: string[];
};

const pricingPlans: PricingPlan[] = [
  {
    id: "premium",
    name: "Premium",
    description:
      "Essential 30-minute visits with feeding, water, and playtime in our package.",
    price: "$140",
    features: [
      "Exclusive access to online fitness classes",
      "VIP perks and discounts on fitness products",
      "24/7 access to expert advice and support",
    ],
  },
  {
    id: "standard",
    name: "Standard",
    description:
      "Essential 30-minute visits with feeding, water, and playtime in our package.",
    price: "$80",
    featured: true,
    features: [
      "Nutrition guidance and meal planning",
      "Monthly progress tracking",
      "Full access to all workout routines",
      "Priority email support",
    ],
  },
  {
    id: "basic",
    name: "Basic",
    description:
      "Essential 30-minute visits with feeding, water, and playtime in our package.",
    price: "$20",
    features: [
      "Weekly fitness tips and motivation",
      "Access to basic workout exercises",
      "Limited access to premium features",
    ],
  },
];

export function PricingSection() {
  return (
    <section className="w-full bg-[#0c0e12] px-4 py-16 md:py-24">
      <div className="mx-auto flex w-full max-w-310 flex-col gap-12">
        <div className="flex flex-col items-center gap-4">
          <div className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/20 px-4 py-1">
            <span className="h-2 w-2 rounded-full bg-[#d5a310]" />
            <span className="text-sm text-[#d5a310] sm:text-base">
              Pricing Plans
            </span>
          </div>

          <h2 className="text-center text-[clamp(32px,5vw,56px)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#d3d3d3]">
            Transparent Pricing for Your
            <br />
            Peace of Mind
          </h2>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute bottom-5 left-1/2 h-18 w-8/12 -translate-x-1/2 bg-[#d5a310] blur-[100px]" />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
            {pricingPlans.map((plan) => (
              <article
                key={plan.id}
                className={`relative overflow-hidden rounded-3xl border p-8 ${
                  plan.featured
                    ? "border-[#d5a310] bg-[#0c0e12]"
                    : "border-[#3b3b3b] bg-transparent"
                }`}
              >
                {plan.featured ? (
                  <div className="pointer-events-none absolute right-0 bottom-0 h-56 w-40 bg-[#d5a310] blur-[104px]" />
                ) : null}

                <div className="relative z-10 flex h-full flex-col">
                  <h3 className="text-2xl font-semibold text-white">
                    {plan.name}
                  </h3>

                  <p className="mt-2 text-base leading-7 text-[#d3d3d3]">
                    {plan.description}
                  </p>

                  <div className="mt-6 flex items-end gap-1">
                    <span
                      className={`text-5xl font-semibold leading-none ${
                        plan.featured ? "text-white" : "text-[#d5a310]"
                      }`}
                    >
                      {plan.price}
                    </span>
                    <span className="pb-1 text-base text-white">/hour</span>
                  </div>

                  {plan.featured ? (
                    <Button className="mt-6 w-full">Get This Plan</Button>
                  ) : (
                    <Button variant="outline" className="mt-6 w-full">
                      Get Started Free
                    </Button>
                  )}

                  <ul className="mt-6 flex flex-col gap-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="inline-flex items-center gap-2"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#d5a310]" />
                        <span className="text-base leading-7 text-white">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
