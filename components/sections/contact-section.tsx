"use client";

import { useState } from "react";

type FormState = {
  name: string;
  email: string;
  message: string;
};

type FormErrors = {
  name?: string;
  email?: string;
  message?: string;
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = "Name is required.";
    if (!form.email.trim()) {
      next.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Please enter a valid email.";
    }
    if (!form.message.trim()) next.message = "Message is required.";
    else if (form.message.trim().length < 10)
      next.message = "Message must be at least 10 characters.";
    return next;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next = validate();
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
    setErrors({});
  };

  const inputBase =
    "w-full bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)] rounded-[12px] px-5 py-4 text-white placeholder-[#666] text-[15px] outline-none focus:border-[#d5a310] focus:bg-[rgba(213,163,16,0.05)] transition-all duration-200";

  return (
    <section className="relative w-full py-4">
      <div className="mx-auto flex w-full max-w-280 flex-col gap-10 md:gap-12">
        <div className="flex w-full flex-col items-center gap-4 text-center">
          <div className="inline-flex w-fit items-center gap-1.5 rounded-[30px] border border-solid border-[rgba(252,252,252,0.16)] px-[17px] py-[3px]">
          <div className="h-2 w-2 flex-shrink-0 rounded-[8px] bg-[#d5a310]" />
          <span className="text-[16px] leading-[25.6px] whitespace-nowrap text-[#d5a310]">
            Contact Us
          </span>
          </div>

          <h2 className="text-[clamp(34px,5vw,56px)] leading-[1.1] font-semibold tracking-[-0.02em] text-white">
            Get In Touch
          </h2>
          <p className="max-w-130 text-[16px] leading-[25.6px] text-[#d3d3d3]">
            Have a question or ready to get started? Send us a message and
            we&apos;ll get back to you as soon as possible.
          </p>
        </div>

        <div
          className="mx-auto w-full max-w-170 rounded-3xl p-6 md:p-10"
          style={{
            background: "rgba(255,255,255,0.04)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.10)",
            boxShadow: "0 8px 40px rgba(0,0,0,0.3)",
          }}
        >
          {submitted ? (
            <div className="flex flex-col items-center gap-5 py-8 text-center">
              <div
                className="flex h-18 w-18 items-center justify-center rounded-full"
                style={{
                  background: "rgba(213,163,16,0.15)",
                  border: "2px solid #d5a310",
                }}
              >
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 13l4 4L19 7"
                    stroke="#d5a310"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <h3 className="text-center text-[28px] leading-[36px] font-semibold text-white">
                Message Sent!
              </h3>

              <p className="max-w-[360px] text-center text-[16px] leading-[25.6px] text-[#d3d3d3]">
                Thank you for reaching out. We&apos;ll be in touch with you
                shortly.
              </p>

              <button
                onClick={() => setSubmitted(false)}
                className="mt-2 cursor-pointer rounded-[40px] bg-[#d5a310] px-8 py-3 transition-colors hover:bg-[#c49200]"
              >
                <span className="text-[16px] leading-[24px] font-semibold text-[#0c0e12]">
                  Send Another
                </span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[14px] leading-[20px] font-semibold text-white">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={inputBase}
                    data-testid="input-name"
                  />
                  {errors.name ? (
                    <span className="text-[13px] text-red-400">{errors.name}</span>
                  ) : null}
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[14px] leading-[20px] font-semibold text-white">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className={inputBase}
                    data-testid="input-email"
                  />
                  {errors.email ? (
                    <span className="text-[13px] text-red-400">{errors.email}</span>
                  ) : null}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[14px] leading-[20px] font-semibold text-white">
                  Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help..."
                  rows={5}
                  className={`${inputBase} resize-none`}
                  data-testid="input-message"
                />
                {errors.message ? (
                  <span className="text-[13px] text-red-400">{errors.message}</span>
                ) : null}
              </div>

              <button
                type="submit"
                className="mt-2 w-full cursor-pointer rounded-[40px] bg-[#d5a310] py-[14px] transition-colors hover:bg-[#c49200]"
                data-testid="button-submit"
              >
                <span className="text-[16px] leading-[24px] font-semibold text-[#0c0e12]">
                  Send Message
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}