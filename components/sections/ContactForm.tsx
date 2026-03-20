"use client";

import { useState } from "react";

type FormStatus = "idle" | "loading" | "success" | "error";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function validate(): FormErrors {
    const e: FormErrors = {};
    if (!name.trim()) e.name = "Name is required.";
    if (!email.trim()) {
      e.email = "Email is required.";
    } else if (!EMAIL_REGEX.test(email.trim())) {
      e.email = "Please enter a valid email address.";
    }
    if (!message.trim()) e.message = "Message is required.";
    return e;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), message: message.trim() }),
      });
      if (res.ok) {
        setStatus("success");
      } else {
        const data = await res.json().catch(() => ({}));
        setErrorMessage((data as { error?: string }).error ?? "Something went wrong. Please try again.");
        setStatus("error");
      }
    } catch {
      setErrorMessage("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        style={{
          padding: "32px 24px",
          border: "1px solid var(--green-mid)",
          borderRadius: "8px",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: "1.5rem", marginBottom: "12px" }}>✓</div>
        <p style={{ color: "var(--green-bright)", fontWeight: 600, marginBottom: "8px" }}>
          Message sent!
        </p>
        <p style={{ color: "var(--text-dim)", fontSize: "0.9rem" }}>
          Thanks for reaching out. I&apos;ll get back to you soon.
        </p>
      </div>
    );
  }

  const disabled = status === "loading";

  return (
    <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      {/* Name */}
      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        <label
          htmlFor="contact-name"
          style={{ fontSize: "0.78rem", color: "var(--text-dim)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.08em" }}
        >
          Name
        </label>
        <input
          id="contact-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={disabled}
          placeholder="Your name"
          style={{
            background: "var(--bg-card)",
            border: `1px solid ${errors.name ? "var(--red, #e05c5c)" : "var(--border-subtle)"}`,
            borderRadius: "6px",
            padding: "10px 14px",
            color: "var(--text-bright)",
            fontSize: "0.9rem",
            fontFamily: "var(--font-body)",
            outline: "none",
            opacity: disabled ? 0.6 : 1,
          }}
        />
        {errors.name && (
          <span style={{ fontSize: "0.78rem", color: "var(--red, #e05c5c)" }}>{errors.name}</span>
        )}
      </div>

      {/* Email */}
      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        <label
          htmlFor="contact-email"
          style={{ fontSize: "0.78rem", color: "var(--text-dim)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.08em" }}
        >
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={disabled}
          placeholder="you@example.com"
          style={{
            background: "var(--bg-card)",
            border: `1px solid ${errors.email ? "var(--red, #e05c5c)" : "var(--border-subtle)"}`,
            borderRadius: "6px",
            padding: "10px 14px",
            color: "var(--text-bright)",
            fontSize: "0.9rem",
            fontFamily: "var(--font-body)",
            outline: "none",
            opacity: disabled ? 0.6 : 1,
          }}
        />
        {errors.email && (
          <span style={{ fontSize: "0.78rem", color: "var(--red, #e05c5c)" }}>{errors.email}</span>
        )}
      </div>

      {/* Message */}
      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        <label
          htmlFor="contact-message"
          style={{ fontSize: "0.78rem", color: "var(--text-dim)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.08em" }}
        >
          Message
        </label>
        <textarea
          id="contact-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          disabled={disabled}
          placeholder="What are you working on?"
          rows={5}
          style={{
            background: "var(--bg-card)",
            border: `1px solid ${errors.message ? "var(--red, #e05c5c)" : "var(--border-subtle)"}`,
            borderRadius: "6px",
            padding: "10px 14px",
            color: "var(--text-bright)",
            fontSize: "0.9rem",
            fontFamily: "var(--font-body)",
            outline: "none",
            resize: "vertical",
            opacity: disabled ? 0.6 : 1,
          }}
        />
        {errors.message && (
          <span style={{ fontSize: "0.78rem", color: "var(--red, #e05c5c)" }}>{errors.message}</span>
        )}
      </div>

      {/* Error banner */}
      {status === "error" && (
        <p style={{ fontSize: "0.85rem", color: "var(--red, #e05c5c)", margin: 0 }}>
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={disabled}
        className="btn-primary"
        style={{ alignSelf: "flex-start", opacity: disabled ? 0.6 : 1, cursor: disabled ? "not-allowed" : "pointer" }}
      >
        {status === "loading" ? "Sending…" : "Send message →"}
      </button>
    </form>
  );
}
