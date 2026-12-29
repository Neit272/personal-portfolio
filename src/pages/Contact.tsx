import { useState } from "react";
import type { FormEvent, ChangeEvent } from "react";
import { Send, CheckCircle2, AlertCircle, Mail, ArrowUpRight } from "lucide-react";
import { PageTransition } from "../components/PageTransition";
import { personalInfo } from "../data";
import {
  buildMailtoHref,
  validateContactForm,
  type ContactFormData,
  type ContactFormErrors,
} from "../utils/contactValidation";

export function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [mailtoFallback, setMailtoFallback] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setMailtoFallback(null);

    const newErrors = validateContactForm(formData);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

    if (!accessKey || accessKey === "MOCK") {
      setMailtoFallback(buildMailtoHref(personalInfo.email, formData));
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          ...formData,
        }),
      });
      const result = await response.json();
      if (result.success) {
        setIsSuccess(true);
        setFormData({ name: "", email: "", subject: "", message: "" });
        setErrors({});
        setTimeout(() => setIsSuccess(false), 5000);
      } else {
        setSubmitError(
          "Failed to send message. Please try again or email me directly."
        );
      }
    } catch {
      setSubmitError(
        "A network error occurred. Please try again or email me directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitError) setSubmitError(null);
  };

  return (
    <PageTransition>
      <div className="space-y-10 py-10 lg:py-14">
        <div className="space-y-2 border-b border-border pb-8">
          <h1 className="text-4xl font-extrabold tracking-[-0.035em] text-foreground sm:text-5xl">
            Get in Touch
          </h1>
          <p className="max-w-[58ch] text-base text-muted-foreground sm:text-lg">
            Reach out about fullstack, applied AI, or security engineering roles
            and collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Direct channels */}
          <aside className="border border-border bg-card lg:col-span-4">
            <div className="border-b border-border px-5 py-4">
              <h2 className="font-mono text-xs font-semibold text-muted-foreground">
                Direct Channels
              </h2>
            </div>

            <dl className="divide-y divide-border text-sm">
              <div className="flex flex-col gap-1 px-5 py-4">
                <dt className="font-mono text-[11px] text-muted-foreground">
                  Email
                </dt>
                <dd className="break-all">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-foreground underline-offset-4 hover:underline"
                  >
                    {personalInfo.email}
                  </a>
                </dd>
              </div>
              <div className="flex flex-col gap-1 px-5 py-4">
                <dt className="font-mono text-[11px] text-muted-foreground">
                  Phone / Zalo
                </dt>
                <dd className="font-mono text-xs text-foreground tabular-nums">
                  {personalInfo.phone}
                </dd>
              </div>
              <div className="flex flex-col gap-1 px-5 py-4">
                <dt className="font-mono text-[11px] text-muted-foreground">
                  Location
                </dt>
                <dd className="text-foreground">{personalInfo.address}</dd>
              </div>
              <div className="flex flex-col gap-2 px-5 py-4">
                <dt className="font-mono text-[11px] text-muted-foreground">
                  Profiles
                </dt>
                <dd className="flex items-center gap-5">
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-foreground underline underline-offset-4 hover:opacity-70"
                  >
                    GitHub
                    <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
                  </a>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-foreground underline underline-offset-4 hover:opacity-70"
                  >
                    LinkedIn
                    <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>
          </aside>

          {/* Correspondence form */}
          <div className="relative border border-border bg-card p-6 sm:p-8 lg:col-span-8">
            {isSuccess && (
              <div
                role="status"
                className="mb-6 flex items-start gap-3 border border-foreground bg-foreground p-5 text-background"
              >
                <CheckCircle2
                  size={20}
                  strokeWidth={1.6}
                  className="mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="text-sm font-bold">Message sent</p>
                  <p className="text-sm text-background/85">
                    Thank you for reaching out. I will reply as soon as
                    possible.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              {submitError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 border-2 border-foreground bg-muted p-4 text-sm font-medium text-foreground"
                >
                  <AlertCircle
                    size={18}
                    strokeWidth={1.6}
                    className="mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{submitError}</span>
                </div>
              )}

              {mailtoFallback && (
                <div
                  role="status"
                  className="space-y-3 border border-border-strong bg-muted p-5 text-sm text-foreground"
                >
                  <p>
                    Direct form delivery is not configured in this environment.
                    Your message is ready to send via your email client.
                  </p>
                  <a
                    href={mailtoFallback}
                    className="inline-flex min-h-10 items-center gap-2 bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-85"
                  >
                    <Mail size={16} strokeWidth={1.6} aria-hidden="true" />
                    <span>Open Email Client</span>
                  </a>
                </div>
              )}

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="name"
                    className="text-sm font-semibold text-foreground"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className={`w-full border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground disabled:opacity-60 ${
                      errors.name
                        ? "border-2 border-foreground"
                        : "border-border focus-visible:border-border-strong"
                    }`}
                    placeholder="Alex Nguyen"
                  />
                  {errors.name && (
                    <p
                      id="name-error"
                      className="flex items-center gap-1.5 text-xs font-medium text-foreground"
                    >
                      <AlertCircle size={13} strokeWidth={1.6} aria-hidden="true" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="email"
                    className="text-sm font-semibold text-foreground"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={`w-full border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground disabled:opacity-60 ${
                      errors.email
                        ? "border-2 border-foreground"
                        : "border-border focus-visible:border-border-strong"
                    }`}
                    placeholder="alex@company.com"
                  />
                  {errors.email && (
                    <p
                      id="email-error"
                      className="flex items-center gap-1.5 text-xs font-medium text-foreground"
                    >
                      <AlertCircle size={13} strokeWidth={1.6} aria-hidden="true" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="subject"
                  className="text-sm font-semibold text-foreground"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject ? "subject-error" : undefined
                  }
                  className={`w-full border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground disabled:opacity-60 ${
                    errors.subject
                      ? "border-2 border-foreground"
                      : "border-border focus-visible:border-border-strong"
                  }`}
                  placeholder="Engineering Role / Project Inquiry"
                />
                {errors.subject && (
                  <p
                    id="subject-error"
                    className="flex items-center gap-1.5 text-xs font-medium text-foreground"
                  >
                    <AlertCircle size={13} strokeWidth={1.6} aria-hidden="true" />
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="message"
                  className="text-sm font-semibold text-foreground"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "message-error" : undefined
                  }
                  className={`w-full resize-none border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground disabled:opacity-60 ${
                    errors.message
                      ? "border-2 border-foreground"
                      : "border-border focus-visible:border-border-strong"
                  }`}
                  placeholder="Share context about the role, team, or project..."
                />
                {errors.message && (
                  <p
                    id="message-error"
                    className="flex items-center gap-1.5 text-xs font-medium text-foreground"
                  >
                    <AlertCircle size={13} strokeWidth={1.6} aria-hidden="true" />
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-85 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {isSubmitting ? (
                  <span>Sending...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={16} strokeWidth={1.6} aria-hidden="true" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
