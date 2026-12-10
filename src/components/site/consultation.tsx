"use client";

import * as React from "react";
import { Loader2, Check } from "lucide-react";
import { FadeIn } from "./fade-in";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const EVENT_TYPES = [
  "Weddings",
  "Birthdays",
  "Parties & Anniversaries",
  "Work & Corporate",
  "Custom",
  "Not sure yet — let's talk",
];

export function Consultation() {
  const [status, setStatus] = React.useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = React.useState<string>("");
  const [form, setForm] = React.useState({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    customEvent: "",
    preferredDate: "",
    vision: "",
    company: "",
  });

  const update = (key: keyof typeof form, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.success) {
        setStatus("success");
        setMessage(
          data.message ?? "Got it — one of us will write back within a couple of days."
        );
      } else {
        setStatus("error");
        setMessage(
          data?.message ??
            "Something glitched on our end. Mind trying again in a moment?"
        );
      }
    } catch {
      setStatus("error");
      setMessage("We couldn't send that just now. Mind trying again shortly?");
    }
  };

  return (
    <section
      id="consult"
      className="relative py-24 md:py-36 bg-[var(--sand)]/55 border-y border-[var(--border)]/70 overflow-hidden"
    >
      {/* Soft sage accent, kept light */}
      <div
        className="absolute -top-24 -left-24 w-72 h-72 rounded-full opacity-40 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(168,181,160,0.5), transparent 70%)" }}
      />

      <div className="container-soft relative">
        <div className="max-w-3xl mx-auto">
          <FadeIn className="text-center">
            <p className="font-sans text-[11px] uppercase tracking-[0.4em] text-[var(--sage-deep)] mb-5">
              First Chat, Free
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.1] text-[var(--charcoal)]">
              Let&apos;s just talk first.
            </h2>
            <p className="mt-5 font-sans text-base md:text-lg text-[var(--charcoal)]/70 leading-relaxed">
              Tell us a little about what you&apos;re thinking. We&apos;ll write
              back within a couple of days to set up a call — no pressure, no
              sales pitch.
            </p>
            <p className="mt-3 font-sans text-sm italic text-[var(--terracotta-deep)]">
              No deposit. No pressure. Just a conversation.
            </p>
          </FadeIn>

          <FadeIn delay={120} className="mt-12">
            <div className="rounded-3xl bg-[var(--paper)]/85 backdrop-blur-sm border border-[var(--border)]/70 p-6 md:p-10 shadow-[0_30px_80px_-40px_rgba(58,53,48,0.35)]">
              {status === "success" ? (
                <div className="text-center py-10 md:py-16">
                  <div className="mx-auto w-16 h-16 rounded-full bg-[var(--sage)]/20 flex items-center justify-center">
                    <Check className="w-8 h-8 text-[var(--sage-deep)]" />
                  </div>
                  <h3 className="mt-6 font-serif text-3xl md:text-4xl text-[var(--charcoal)]">
                    Thanks — we got it.
                  </h3>
                  <p className="mt-3 max-w-md mx-auto font-sans text-base text-[var(--charcoal)]/75 leading-relaxed">
                    {message}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("idle");
                      setMessage("");
                      setForm({
                        name: "",
                        email: "",
                        phone: "",
                        eventType: "",
                        customEvent: "",
                        preferredDate: "",
                        vision: "",
                        company: "",
                      });
                    }}
                    className="mt-7 inline-flex items-center justify-center rounded-full border border-[var(--charcoal)]/25 px-6 py-2.5 text-sm font-medium text-[var(--charcoal)] hover:bg-[var(--sand)]/60 transition-colors"
                  >
                    Send another note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6" noValidate>
                  {/* Honeypot for bots — hidden from people and screen readers */}
                  <input
                    type="text"
                    name="company"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                    value={form.company}
                    onChange={(e) => update("company", e.target.value)}
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-[var(--charcoal)] font-sans text-sm">
                        Name <span className="text-[var(--terracotta)]">*</span>
                      </Label>
                      <Input
                        id="name"
                        required
                        value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                        placeholder="Your name"
                        className="bg-[var(--paper)] border-[var(--border)] focus-visible:ring-[var(--terracotta)]/40"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-[var(--charcoal)] font-sans text-sm">
                        Email <span className="text-[var(--terracotta)]">*</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => update("email", e.target.value)}
                        placeholder="you@example.com"
                        className="bg-[var(--paper)] border-[var(--border)] focus-visible:ring-[var(--terracotta)]/40"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-[var(--charcoal)] font-sans text-sm">
                        Phone <span className="text-[var(--charcoal)]/40 text-xs">(optional)</span>
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        placeholder="+91 98765 43210"
                        className="bg-[var(--paper)] border-[var(--border)] focus-visible:ring-[var(--terracotta)]/40"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="eventType" className="text-[var(--charcoal)] font-sans text-sm">
                        Event Type
                      </Label>
                      <Select
                        value={form.eventType}
                        onValueChange={(v) => update("eventType", v)}
                      >
                        <SelectTrigger
                          id="eventType"
                          className="bg-[var(--paper)] border-[var(--border)] focus-visible:ring-[var(--terracotta)]/40 w-full"
                        >
                          <SelectValue placeholder="Choose an event type" />
                        </SelectTrigger>
                        <SelectContent>
                          {EVENT_TYPES.map((t) => (
                            <SelectItem key={t} value={t}>
                              {t}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {form.eventType === "Custom" && (
                    <div className="space-y-2">
                      <Label htmlFor="customEvent" className="text-[var(--charcoal)] font-sans text-sm">
                        What kind of event?
                      </Label>
                      <Input
                        id="customEvent"
                        value={form.customEvent}
                        onChange={(e) => update("customEvent", e.target.value)}
                        placeholder="e.g. engagement, baby shower, housewarming, reunion"
                        maxLength={120}
                        className="bg-[var(--paper)] border-[var(--border)] focus-visible:ring-[var(--terracotta)]/40"
                      />
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="preferredDate" className="text-[var(--charcoal)] font-sans text-sm">
                      Preferred Date
                    </Label>
                    <Input
                      id="preferredDate"
                      type="date"
                      value={form.preferredDate}
                      onChange={(e) => update("preferredDate", e.target.value)}
                      className="bg-[var(--paper)] border-[var(--border)] focus-visible:ring-[var(--terracotta)]/40"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="vision" className="text-[var(--charcoal)] font-sans text-sm">
                      Tell us about your vision
                    </Label>
                    <Textarea
                      id="vision"
                      rows={4}
                      value={form.vision}
                      onChange={(e) => update("vision", e.target.value)}
                      placeholder="A feeling, a season, a song — whatever the evening is built around."
                      className="bg-[var(--paper)] border-[var(--border)] focus-visible:ring-[var(--terracotta)]/40 resize-none"
                    />
                  </div>

                  {status === "error" && (
                    <p className="font-sans text-sm text-[var(--terracotta-deep)]">{message}</p>
                  )}

                  <div className="flex flex-col sm:flex-row items-center gap-4 pt-1">
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--terracotta)] px-8 py-3.5 text-sm md:text-base font-medium text-[var(--paper)] shadow-[0_14px_40px_-12px_rgba(201,123,92,0.75)] hover:bg-[var(--terracotta-deep)] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed w-full sm:w-auto"
                    >
                      {status === "loading" ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending…
                        </>
                      ) : (
                        "Send your note"
                      )}
                    </button>
                    <span className="font-sans text-xs text-[var(--charcoal)]/55 text-center sm:text-left">
                      We usually reply within two days.
                    </span>
                  </div>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
