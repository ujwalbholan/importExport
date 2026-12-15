"use client";

import { FormEvent, Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Clock, Globe2, Mail, MapPin } from "lucide-react";

interface FormState {
  name: string;
  email: string;
  company: string;
  topic: string;
  productInterest: string;
  message: string;
}

const initialFormState: FormState = {
  name: "",
  email: "",
  company: "",
  topic: "Product & Wholesale Inquiry",
  productInterest: "",
  message: "",
};

function ContactFormContent() {
  const searchParams = useSearchParams();
  const [formData, setFormData] = useState<FormState>(initialFormState);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const productFromUrl = searchParams.get("product");
    if (productFromUrl) {
      setFormData((prev) => ({
        ...prev,
        topic: "Product & Wholesale Inquiry",
        productInterest: productFromUrl,
        message:
          prev.message ||
          `Hello, I would like more information about ${productFromUrl}.`,
      }));
    }
  }, [searchParams]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <div className="mx-auto max-w-6xl space-y-14 px-4 py-12 sm:px-6 sm:py-16">
        {/* Page Header */}
        <section className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
            Contact Us
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-gray-950 sm:text-5xl">
            Start a conversation with Nepalcan Global Ventures Inc.
          </h1>
          <p className="text-lg leading-relaxed text-gray-600">
            Reach out regarding cross-border sourcing, wholesale product
            inquiries, commercial services, or partner associations between
            Nepal and Canada.
          </p>
          <div className="inline-flex items-center rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-900">
            Sample contact details & local form state — Connect an API route or
            email service for live submissions
          </div>
        </section>

        {/* Main 2-Column Layout: Form + Contact Details */}
        <section className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Inquiry Form */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-2xs sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="space-y-4 py-6">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-green-100 text-green-800">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-semibold tracking-tight text-gray-950">
                  Inquiry preview recorded
                </h2>
                <p className="text-sm leading-relaxed text-gray-600">
                  Thank you,{" "}
                  <span className="font-medium text-gray-900">
                    {formData.name || "there"}
                  </span>
                  . This form currently confirms your input on the client side;
                  connect a backend endpoint or email provider to deliver
                  messages to your inbox.
                </p>
                <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 text-xs text-gray-700 space-y-1">
                  <p>
                    <span className="font-semibold">Topic:</span>{" "}
                    {formData.topic}
                  </p>
                  {formData.productInterest && (
                    <p>
                      <span className="font-semibold">Product:</span>{" "}
                      {formData.productInterest}
                    </p>
                  )}
                  <p>
                    <span className="font-semibold">Reply Email:</span>{" "}
                    {formData.email}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData(initialFormState);
                  }}
                  className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-800 transition-colors hover:bg-gray-50"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-900"
                    >
                      Full Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Alex Sharma"
                      className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-gray-950 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-900"
                    >
                      Work Email *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="alex@company.com"
                      className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-gray-950 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="company"
                      className="block text-sm font-medium text-gray-900"
                    >
                      Company / Organization
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                      placeholder="Sample Trading Ltd."
                      className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-gray-950 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="topic"
                      className="block text-sm font-medium text-gray-900"
                    >
                      Inquiry Topic
                    </label>
                    <select
                      id="topic"
                      name="topic"
                      value={formData.topic}
                      onChange={(e) =>
                        setFormData({ ...formData, topic: e.target.value })
                      }
                      className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 focus:border-gray-950 focus:outline-none"
                    >
                      <option value="Product & Wholesale Inquiry">
                        Product & Wholesale Inquiry
                      </option>
                      <option value="Commercial Services">
                        Commercial Services
                      </option>
                      <option value="Associations & Partnerships">
                        Associations & Partnerships
                      </option>
                      <option value="General Question">General Question</option>
                    </select>
                  </div>
                </div>

                {formData.productInterest && (
                  <div className="space-y-1.5">
                    <label
                      htmlFor="productInterest"
                      className="block text-sm font-medium text-gray-900"
                    >
                      Referenced Product
                    </label>
                    <input
                      id="productInterest"
                      name="productInterest"
                      type="text"
                      value={formData.productInterest}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          productInterest: e.target.value,
                        })
                      }
                      className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3.5 py-2 text-sm text-gray-700"
                    />
                  </div>
                )}

                <div className="space-y-1.5">
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-900"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Share your goals, approximate order quantities or timelines, and any questions..."
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-gray-950 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-gray-950 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-800 sm:w-auto"
                >
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>

          {/* Direct Channels & Regional Presence */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-6 space-y-5">
              <h2 className="text-lg font-semibold tracking-tight text-gray-950">
                Direct Channels
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-gray-700"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-gray-900">Email</p>
                    <p className="text-gray-600">contact@example.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-gray-700"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-gray-900">
                      Nepal Liaison (Sample)
                    </p>
                    <p className="text-gray-600">
                      Kathmandu Valley / Bagmati Province, Nepal
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe2
                    className="mt-0.5 h-4 w-4 shrink-0 text-gray-700"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-gray-900">
                      Canada Corridor (Sample)
                    </p>
                    <p className="text-gray-600">
                      Cross-border trade & partner coordination across Canada
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-gray-700"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-gray-900">Response Window</p>
                    <p className="text-gray-600">
                      Monday – Friday across NPT & North American time zones
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-6 space-y-2">
              <h3 className="text-sm font-semibold text-gray-950">
                Helpful Details to Include
              </h3>
              <p className="text-sm leading-relaxed text-gray-600">
                When asking about products or trade support, mentioning your
                destination city, expected volume, and target timeline helps us
                give a clearer initial response.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-16 text-sm text-gray-500">
          Loading contact form...
        </div>
      }
    >
      <ContactFormContent />
    </Suspense>
  );
}
