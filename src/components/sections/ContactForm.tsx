"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

type Errors = Partial<Record<"name" | "email" | "message", string>>;
type Status = "idle" | "sending" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const t = useTranslations("contact.form");
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  const validate = (): Errors => {
    const next: Errors = {};
    if (!values.name.trim()) next.name = t("errors.nameRequired");
    if (!values.email.trim()) next.email = t("errors.emailRequired");
    else if (!EMAIL_RE.test(values.email)) next.email = t("errors.emailInvalid");
    if (!values.message.trim()) next.message = t("errors.messageRequired");
    return next;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setValues({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const field =
    "w-full border-0 border-b border-line-strong bg-transparent py-3 text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none focus:ring-0 transition-colors";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-8">
      <Field
        id="name"
        label={t("name")}
        error={errors.name}
        className={field}
        value={values.name}
        placeholder={t("namePlaceholder")}
        onChange={(v) => setValues((s) => ({ ...s, name: v }))}
      />
      <Field
        id="email"
        type="email"
        label={t("email")}
        error={errors.email}
        className={field}
        value={values.email}
        placeholder={t("emailPlaceholder")}
        onChange={(v) => setValues((s) => ({ ...s, email: v }))}
      />

      <div>
        <label htmlFor="message" className="label-mono mb-2 block">
          {t("message")}
        </label>
        <textarea
          id="message"
          rows={4}
          className={`${field} resize-none`}
          placeholder={t("messagePlaceholder")}
          value={values.message}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          onChange={(e) =>
            setValues((s) => ({ ...s, message: e.target.value }))
          }
        />
        {errors.message && (
          <p id="message-error" className="mt-2 font-mono text-xs text-golden">
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex items-center gap-3 border border-line-strong bg-jet px-6 py-4 text-sm text-linen transition-all hover:bg-accent hover:border-accent active:scale-[0.97] disabled:opacity-60"
        >
          <span className="font-mono uppercase tracking-widest">
            {status === "sending" ? t("sending") : t("submit")}
          </span>
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </button>

        {status === "success" && (
          <p className="font-mono text-xs text-foreground" role="status">
            {t("success")}
          </p>
        )}
        {status === "error" && (
          <p className="font-mono text-xs text-golden" role="alert">
            {t("error")}
          </p>
        )}
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  placeholder,
  className,
  type = "text",
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  placeholder?: string;
  className?: string;
  type?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="label-mono mb-2 block">
        {label}
      </label>
      <input
        id={id}
        type={type}
        className={className}
        value={value}
        placeholder={placeholder}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(e) => onChange(e.target.value)}
      />
      {error && (
        <p id={`${id}-error`} className="mt-2 font-mono text-xs text-golden">
          {error}
        </p>
      )}
    </div>
  );
}
