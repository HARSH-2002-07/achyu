"use client";

import * as React from "react";
import { Check, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { whatsappLink } from "@/lib/contact";

const SERVICES = [
  "Safari",
  "Hotel / rooms",
  "Photography & videography",
  "Wedding photo shoot",
] as const;

const NATIONALITIES = ["Indian", "Foreign national"] as const;
const VEHICLES = ["Gypsy (6 seats)", "Canter (20 seats)", "Either"] as const;

type FormState = {
  services: string[];
  name: string;
  phone: string;
  email: string;
  nationality: "" | (typeof NATIONALITIES)[number];
  guests: string;
  arrival: string;
  departure: string;
  vehicle: string;
  message: string;
  company: string; // honeypot
};

const EMPTY: FormState = {
  services: ["Safari"],
  name: "",
  phone: "",
  email: "",
  nationality: "",
  guests: "2",
  arrival: "",
  departure: "",
  vehicle: "",
  message: "",
  company: "",
};

const fieldCls = "bg-[var(--paper)] border-[var(--border)] focus-visible:ring-[var(--terracotta)]/40";

function Field({
  id,
  label,
  required,
  children,
  className,
}: {
  id: string;
  label: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={id} className="text-[var(--charcoal)] font-sans text-sm">
        {label}
        {required && <span className="text-[var(--terracotta)]"> *</span>}
      </Label>
      {children}
    </div>
  );
}

/** A row of pill toggles: multi-select (checkbox) or single-select (radio). */
function Pills({
  name,
  options,
  isOn,
  onToggle,
  type,
}: {
  name: string;
  options: readonly string[];
  isOn: (o: string) => boolean;
  onToggle: (o: string) => void;
  type: "checkbox" | "radio";
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = isOn(o);
        return (
          <label
            key={o}
            className={cn(
              "cursor-pointer select-none rounded-full border px-4 py-2 font-sans text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[var(--terracotta)]/40",
              on
                ? "border-[var(--charcoal)] bg-[var(--charcoal)] text-[var(--paper)]"
                : "border-[var(--border)] bg-[var(--paper)] text-[var(--charcoal)]/80 hover:border-[var(--charcoal)]/40"
            )}
          >
            <input type={type} name={name} className="sr-only" checked={on} onChange={() => onToggle(o)} />
            {on && type === "checkbox" && <Check className="inline w-3.5 h-3.5 mr-1.5 -mt-0.5" />}
            {o}
          </label>
        );
      })}
    </div>
  );
}

export function BookingForm() {
  const [form, setForm] = React.useState<FormState>(EMPTY);
  const [status, setStatus] = React.useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = React.useState("");

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const toggleService = (s: string) =>
    setForm((f) => ({
      ...f,
      services: f.services.includes(s) ? f.services.filter((x) => x !== s) : [...f.services, s],
    }));

  const wantsSafari = form.services.includes("Safari");
  const wantsHotel = form.services.includes("Hotel / rooms");
  const today = new Date().toISOString().slice(0, 10);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;

    const problem =
      form.services.length === 0
        ? "Please pick at least one service."
        : !form.name.trim() || !form.phone.trim() || !form.email.trim()
          ? "Please fill in your name, phone / WhatsApp and email."
          : !form.nationality
            ? "Please choose Indian or foreign national."
            : null;
    if (problem) {
      setStatus("error");
      setMessage(problem);
      return;
    }

    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.success) {
        setStatus("success");
        setMessage(data.message);
      } else {
        setStatus("error");
        setMessage(data?.message ?? "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("We couldn't send that just now. Please try again, or message us on WhatsApp.");
    }
  };

  if (status === "success") {
    return (
      <div className="text-center py-10 md:py-16">
        <div className="mx-auto w-16 h-16 rounded-full bg-[var(--sage)]/20 flex items-center justify-center">
          <Check className="w-8 h-8 text-[var(--sage-deep)]" />
        </div>
        <h3 className="mt-6 font-serif text-3xl md:text-4xl text-[var(--charcoal)]">Request received.</h3>
        <p className="mt-3 max-w-md mx-auto font-sans text-base text-[var(--charcoal)]/75 leading-relaxed">
          {message}
        </p>
        <button
          type="button"
          onClick={() => {
            setForm(EMPTY);
            setStatus("idle");
            setMessage("");
          }}
          className="mt-7 inline-flex items-center justify-center rounded-full border border-[var(--charcoal)]/25 px-6 py-2.5 text-sm font-medium text-[var(--charcoal)] hover:bg-[var(--sand)]/60 transition-colors"
        >
          Make another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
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

      <fieldset>
        <legend className="font-sans text-sm text-[var(--charcoal)] mb-3">
          What would you like to book? <span className="text-[var(--terracotta)]">*</span>
        </legend>
        <Pills
          name="services"
          type="checkbox"
          options={SERVICES}
          isOn={(o) => form.services.includes(o)}
          onToggle={toggleService}
        />
      </fieldset>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Field id="b-name" label="Name" required>
          <Input
            id="b-name"
            autoComplete="name"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="As on your ID"
            className={fieldCls}
          />
        </Field>
        <Field id="b-phone" label="Phone / WhatsApp" required>
          <Input
            id="b-phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder="+91 98765 43210"
            className={fieldCls}
          />
        </Field>
        <Field id="b-email" label="Email" required>
          <Input
            id="b-email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="you@example.com"
            className={fieldCls}
          />
        </Field>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-x-6 gap-y-4 items-end">
        <fieldset>
          <legend className="font-sans text-sm text-[var(--charcoal)] mb-2">
            Nationality <span className="text-[var(--terracotta)]">*</span>
          </legend>
          <Pills
            name="nationality"
            type="radio"
            options={NATIONALITIES}
            isOn={(o) => form.nationality === o}
            onToggle={(o) => update("nationality", o as FormState["nationality"])}
          />
        </fieldset>
        {wantsSafari && (
          <fieldset>
            <legend className="font-sans text-sm text-[var(--charcoal)] mb-2">Safari vehicle</legend>
            <Pills
              name="vehicle"
              type="radio"
              options={VEHICLES}
              isOn={(o) => form.vehicle === o}
              onToggle={(o) => update("vehicle", o)}
            />
          </fieldset>
        )}
      </div>

      <div className={cn("grid grid-cols-2 gap-4", wantsHotel ? "md:grid-cols-3" : "md:grid-cols-2")}>
        <Field id="b-guests" label="Guests">
          <Input
            id="b-guests"
            type="number"
            min={1}
            max={60}
            value={form.guests}
            onChange={(e) => update("guests", e.target.value)}
            className={fieldCls}
          />
        </Field>
        <Field id="b-arrival" label={wantsHotel ? "Check-in" : "Date"}>
          <Input
            id="b-arrival"
            type="date"
            min={today}
            value={form.arrival}
            onChange={(e) => update("arrival", e.target.value)}
            className={fieldCls}
          />
        </Field>
        {wantsHotel && (
          <Field id="b-departure" label="Check-out" className="col-span-2 md:col-span-1">
            <Input
              id="b-departure"
              type="date"
              min={form.arrival || today}
              value={form.departure}
              onChange={(e) => update("departure", e.target.value)}
              className={fieldCls}
            />
          </Field>
        )}
      </div>

      <Field id="b-message" label="Anything else? (optional)">
        <Textarea
          id="b-message"
          rows={2}
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          placeholder="Rooms needed, budget, morning or afternoon safari, questions…"
          className={cn(fieldCls, "resize-none")}
        />
      </Field>

      {status === "error" && (
        <p role="alert" className="font-sans text-sm text-[var(--terracotta-deep)]">
          {message}
        </p>
      )}

      <div className="flex flex-col sm:flex-row items-center gap-4">
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex shrink-0 whitespace-nowrap items-center justify-center gap-2 rounded-full bg-[var(--terracotta)] px-8 py-3.5 text-sm md:text-base font-medium text-[var(--paper)] shadow-[0_14px_40px_-12px_rgba(201,123,92,0.75)] hover:bg-[var(--terracotta-deep)] transition-colors disabled:opacity-70 disabled:cursor-not-allowed w-full sm:w-auto"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Sending…
            </>
          ) : (
            "Send booking request"
          )}
        </button>
        <span className="font-sans text-xs text-[var(--charcoal)]/55 text-center sm:text-left">
          No payment now — we confirm availability first. Prefer chat?{" "}
          <a
            href={whatsappLink("Hi Achyu, I'd like to book a Ranthambore safari.")}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-[var(--charcoal)]"
          >
            WhatsApp us
          </a>
          .
        </span>
      </div>
    </form>
  );
}
