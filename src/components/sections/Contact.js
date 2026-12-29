import React, { useState } from "react";
import { Check, Copy, Github, Linkedin, Mail, Send } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { profileData } from "../../data/profile";
import { SectionHeading } from "../ui/SectionHeading";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";

export function Contact() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [error, setError] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) {
      setError("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError(t.contact.requiredError);
      return;
    }

    const subject = encodeURIComponent(
      `Portfolio xabari — ${trimmedName}`
    );
    const body = encodeURIComponent(
      `Ism: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );
    window.location.href = `mailto:${profileData.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={t.contact.eyebrow}
            title={t.contact.title}
            subtitle={t.contact.subtitle}
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <Reveal delay={80} className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-[#214C38]/85 bg-[#15211A]/85 p-6">
              <p className="text-sm leading-relaxed text-[#C6D4CC]">
                {t.contact.closingMessage}
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-[#214C38] bg-[#101713] p-3.5">
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail
                      className="h-4 w-4 shrink-0 text-[#CCFF6E]"
                      aria-hidden="true"
                    />
                    <a
                      href={`mailto:${profileData.email}`}
                      className="truncate text-sm font-medium text-[#F2F7F4] hover:text-[#CCFF6E] transition-colors"
                    >
                      {profileData.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={t.contact.copyEmail}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#214C38] text-[#C6D4CC] transition-colors hover:border-[#CCFF6E]/50 hover:text-[#CCFF6E]"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-[#CCFF6E]" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <Button
                  href={`mailto:${profileData.email}`}
                  variant="primary"
                  className="w-full"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{t.contact.emailButton}</span>
                </Button>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <Button
                    href={profileData.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    className="w-full"
                  >
                    <Github className="h-4 w-4 text-[#CCFF6E]" aria-hidden="true" />
                    <span>{t.contact.githubLabel}</span>
                  </Button>
                  <Button
                    href={profileData.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    className="w-full"
                  >
                    <Linkedin className="h-4 w-4 text-[#CCFF6E]" aria-hidden="true" />
                    <span>{t.contact.linkedinLabel}</span>
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={160} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#214C38]/85 bg-[#15211A]/85 p-6 sm:p-7"
            >
              <h3 className="font-display text-xl font-bold text-[#F2F7F4]">
                {t.contact.formTitle}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-[#A7B8AE]">
                {t.contact.formNote}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-[#C6D4CC]"
                  >
                    {t.contact.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t.contact.namePlaceholder}
                    className="w-full rounded-xl border border-[#214C38] bg-[#101713] px-4 py-3 text-sm text-[#F2F7F4] placeholder-[#6F8277] transition-colors focus:border-[#CCFF6E]/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-[#C6D4CC]"
                  >
                    {t.contact.emailFieldLabel}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t.contact.emailPlaceholder}
                    className="w-full rounded-xl border border-[#214C38] bg-[#101713] px-4 py-3 text-sm text-[#F2F7F4] placeholder-[#6F8277] transition-colors focus:border-[#CCFF6E]/60 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-[#C6D4CC]"
                >
                  {t.contact.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={t.contact.messagePlaceholder}
                  className="w-full resize-none rounded-xl border border-[#214C38] bg-[#101713] px-4 py-3 text-sm text-[#F2F7F4] placeholder-[#6F8277] transition-colors focus:border-[#CCFF6E]/60 focus:outline-none"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-3 text-xs font-medium text-[#CCFF6E]"
                >
                  {error}
                </p>
              )}

              <div className="mt-6">
                <Button type="submit" variant="primary">
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{t.contact.submitButton}</span>
                </Button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}