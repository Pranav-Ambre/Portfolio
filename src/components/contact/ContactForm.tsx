"use client";

import { Send } from "lucide-react";
import { useActionState } from "react";
import { sendMessage } from "@/app/contact/actions";
import type { ContactField, ContactState } from "@/lib/contactSchema";
import styles from "./Contact.module.scss";

const initialState: ContactState = { status: "idle" };

const fields: readonly {
  name: ContactField;
  label: string;
  type: "text" | "email" | "textarea";
  autoComplete?: string;
  maxLength: number;
}[] = [
  {
    name: "name",
    label: "Full name",
    type: "text",
    autoComplete: "name",
    maxLength: 80,
  },
  {
    name: "email",
    label: "Email address",
    type: "email",
    autoComplete: "email",
    maxLength: 254,
  },
  {
    name: "subject",
    label: "Subject",
    type: "text",
    maxLength: 120,
  },
  {
    name: "message",
    label: "Message",
    type: "textarea",
    maxLength: 3000,
  },
];

export default function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    sendMessage,
    initialState,
  );

  return (
    <form action={formAction} className={styles.form} noValidate>
      {fields.map(({ name, label, type, ...rest }) => {
        const error = state.errors?.[name]?.[0];

        const isFullWidth = name === "subject" || name === "message";

        const props = {
          ...rest,
          id: name,
          name,
          required: true,
          className: styles.input,
          defaultValue: state.values?.[name] ?? "",
          "aria-invalid": Boolean(error),
          "aria-describedby": error ? `${name}-error` : undefined,
        };

        return (
          <div
            key={name}
            className={`${styles.field} ${isFullWidth ? styles.fieldFull : ""}`}
          >
            <label htmlFor={name}>{label}</label>

            {type === "textarea" ? (
              <textarea {...props} rows={5} />
            ) : (
              <input {...props} type={type} />
            )}

            {error && (
              <p id={`${name}-error`} className={styles.error}>
                {error}
              </p>
            )}
          </div>
        );
      })}

      {/* Honeypot field for spam protection */}
      <div className={styles.trap} aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <button
        type="submit"
        className="button button-primary"
        disabled={isPending}
      >
        <Send size={17} aria-hidden="true" />
        {isPending ? "Sending..." : "Send Message"}
      </button>

      <p
        role="status"
        aria-live="polite"
        className={state.status === "error" ? styles.error : styles.success}
      >
        {!isPending ? state.message : ""}
      </p>
    </form>
  );
}
