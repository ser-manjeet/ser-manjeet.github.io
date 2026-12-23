"use client";
import { useRef, useState, type MouseEvent } from "react";
import { buildMailto, type Message } from "../lib/mailto";

const empty: Message = { name: "", email: "", subject: "", message: "" };
const field = "mt-1 w-full rounded-lg border border-line bg-bg p-3 focus:border-accent";

export default function ContactForm() {
  const [values, setValues] = useState(empty);
  const form = useRef<HTMLFormElement>(null);
  const set = (key: keyof Message, value: string) => setValues((v) => ({ ...v, [key]: value }));
  const send = (e: MouseEvent) => {
    if (!form.current?.reportValidity()) e.preventDefault();
  };

  return (
    <form ref={form} onSubmit={(e) => e.preventDefault()} className="grid gap-4 sm:grid-cols-2">
      {(["name", "email", "subject"] as const).map((key) => (
        <label key={key} className={`capitalize ${key === "subject" ? "sm:col-span-2" : ""}`}>
          {key}
          <input required type={key === "email" ? "email" : "text"} autoComplete={key === "subject" ? "off" : key}
            value={values[key]} onChange={(e) => set(key, e.target.value)} className={field} />
        </label>
      ))}
      <label className="sm:col-span-2">
        Message
        <textarea required rows={5} value={values.message} onChange={(e) => set("message", e.target.value)} className={field} />
      </label>
      <div className="sm:col-span-2">
        <a href={buildMailto(values)} onClick={send} className="btn">Send message</a>
        <p className="mt-3 text-muted">This opens your email app with the message filled in.</p>
      </div>
    </form>
  );
}
