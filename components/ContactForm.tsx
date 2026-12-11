"use client";

import { useRef, useState, type FormEvent } from "react";
import { me } from "@/lib/data";

type Result = { sent: true; name: string } | { sent: false; gmail: string; whatsapp: string; mailto: string };

export default function ContactForm() {
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const popup = useRef<HTMLDialogElement>(null);

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const text = (key: string) => String(data.get(key) ?? "");
    const subject = `Portfolio contact: ${text("subject")}`;
    data.set("access_key", me.web3formsKey);
    data.set("subject", subject);
    setSending(true);
    let sent = false;
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
        signal: AbortSignal.timeout(20000),
      });
      // The mail service can refuse a message and still answer 200, so the "success" field decides.
      const reply = await res.json();
      sent = res.ok && String(reply.success) === "true";
      if (!sent) console.warn("Contact form:", res.status, reply.message);
    } catch (error) {
      console.warn("Contact form:", error);
    }
    if (sent) {
      setResult({ sent: true, name: text("name") });
      form.reset();
    } else {
      const body = encodeURIComponent(`${text("message")}\n\n${text("name")}\n${text("email")}`);
      const title = encodeURIComponent(subject);
      setResult({
        sent: false,
        gmail: `https://mail.google.com/mail/?view=cm&to=${me.email}&su=${title}&body=${body}`,
        whatsapp: `https://wa.me/${me.tel.replace("+", "")}?text=${body}`,
        mailto: `mailto:${me.email}?subject=${title}&body=${body}`,
      });
    }
    setSending(false);
    popup.current?.showModal();
  }

  return (
    <>
      <form className="form" onSubmit={send}>
        <div className="field">
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" autoComplete="email" required />
        </div>
        <div className="field wide">
          <label htmlFor="subject">Subject</label>
          <input id="subject" name="subject" required />
        </div>
        <div className="field wide">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows={6} required />
        </div>
        <div className="wide">
          <button type="submit" className="btn" disabled={sending}>
            {sending ? "Sending message…" : "Send message"}
          </button>
        </div>
      </form>

      <dialog ref={popup} className="popup" aria-labelledby="popup-title" onClick={(e) => e.target === popup.current && popup.current.close()}>
        {result && (
          <div className="popup-in">
            <h3 id="popup-title" className={result.sent ? "sent" : "failed"}>{result.sent ? "Message sent" : "Your message couldn't be sent"}</h3>
            {result.sent ? (
              <p>Thank you, {result.name}. I&apos;ll reply to your email address.</p>
            ) : (
              <p>The mail service isn&apos;t responding. Send the same message another way; it&apos;s already filled in.</p>
            )}
            <div className="buttons">
              {!result.sent && (
                <>
                  <a className="btn" href={result.whatsapp} target="_blank" rel="noopener noreferrer">Send on WhatsApp</a>
                  <a className="btn btn-line" href={result.gmail} target="_blank" rel="noopener noreferrer">Send with Gmail</a>
                  <a className="btn btn-line" href={result.mailto}>Use email app</a>
                </>
              )}
              <button type="button" className={result.sent ? "btn" : "btn btn-line"} onClick={() => popup.current?.close()}>Close</button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
