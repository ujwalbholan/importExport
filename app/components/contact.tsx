"use client";

import { FormEvent, useState } from "react";
import { PageIntro } from "./page-intro";

const roles = [
  "Buyer / Importer",
  "Supplier / Exporter",
  "Logistics partner",
  "General enquiry",
];

export function Contact() {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "");
    const email = String(form.get("email") ?? "");
    const phone = String(form.get("phone") ?? "");
    const role = String(form.get("role") ?? "");
    const message = String(form.get("message") ?? "");

    const subject = encodeURIComponent(`Trade enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nContact number: ${phone}\nContact type: ${role}\n\nMessage:\n${message}`,
    );

    setStatus("Opening your email app...");
    window.location.href = `mailto:hello@himalayantrade.com?subject=${subject}&body=${body}`;
  }

  return (
    <section
      id="contact"
      className="px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-7xl space-y-8">
        <PageIntro
          title="Let’s build a reliable trade connection."
          description="Tell us what you need, how much you plan to trade, and where the shipment is headed."
        />

        <div className="grid overflow-hidden rounded-[24px] border border-sky-950/10 bg-white lg:grid-cols-[.78fr_1.22fr]">
          <div className="relative isolate overflow-hidden bg-[linear-gradient(175deg,#62aaf5_0%,#8cbfe8_55%,#bde1f7_100%)] p-5 text-sky-950 sm:p-8 lg:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_12%,rgba(255,255,255,.9),transparent_22%),radial-gradient(ellipse_at_20%_100%,rgba(255,255,255,.5),transparent_45%)]"
            />
            <div className="relative z-10">
              <h2 className="text-lg font-bold text-sky-950">
                Direct contact details
              </h2>
              <div className="mt-6 space-y-4 text-sm">
                <a
                  className="flex min-w-0 flex-wrap items-center gap-3 font-semibold break-all"
                  href="mailto:hello@himalayantrade.com"
                >
                  <span className="grid size-9 place-items-center rounded-md bg-white/70">
                    @
                  </span>
                  hello@himalayantrade.com
                </a>
                <div className="flex items-center gap-3 font-semibold">
                  <span className="grid size-9 place-items-center rounded-md bg-white/70">
                    #
                  </span>
                  Canada to Nepal
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-5 sm:p-8 lg:p-12">
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
              <label className="grid gap-2 text-sm font-bold text-sky-950">
                Full name
                <input
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  className="h-12 rounded-md border border-sky-950/10 bg-[#f2f8fd] px-4 text-sm font-normal outline-none transition focus:border-sky-700 focus:ring-2 focus:ring-sky-700/10"
                />
              </label>

              <label className="grid gap-2 text-sm font-bold text-sky-950">
                Email address
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="h-12 rounded-md border border-sky-950/10 bg-[#f2f8fd] px-4 text-sm font-normal outline-none transition focus:border-sky-700 focus:ring-2 focus:ring-sky-700/10"
                />
              </label>

              <label className="grid gap-2 text-sm font-bold text-sky-950">
                Contact number
                <input
                  name="phone"
                  type="tel"
                  placeholder="+977 ..."
                  className="h-12 rounded-md border border-sky-950/10 bg-[#f2f8fd] px-4 text-sm font-normal outline-none transition focus:border-sky-700 focus:ring-2 focus:ring-sky-700/10"
                />
              </label>

              <label className="grid gap-2 text-sm font-bold text-sky-950">
                I am a
                <select
                  name="role"
                  required
                  defaultValue=""
                  className="h-12 rounded-md border border-sky-950/10 bg-[#f2f8fd] px-4 text-sm font-normal outline-none transition focus:border-sky-700 focus:ring-2 focus:ring-sky-700/10"
                >
                  <option value="" disabled>
                    Select one
                  </option>
                  {roles.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </label>

              <label className="grid gap-2 text-sm font-bold text-sky-950 sm:col-span-2">
                Message
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell us about the lentils or pulses you need..."
                  className="resize-none rounded-md border border-sky-950/10 bg-[#f2f8fd] px-4 py-3 text-sm font-normal outline-none transition focus:border-sky-700 focus:ring-2 focus:ring-sky-700/10"
                />
              </label>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center rounded-md bg-sky-700 px-6 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-sky-800"
              >
                Send enquiry
              </button>
              {status && (
                <p className="text-sm font-semibold text-sky-700" role="status">
                  {status}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
