import { useState } from "react";
import { useLang } from "@/i18n";
import { KIT_FORM_ID } from "@/config";

/**
 * "Don't miss new pages" email sign-up, styled like the site; addresses go to the Kit form.
 * Kit then sends its own confirmation email (double opt-in).
 */
export default function NotifyForm({ className = "" }: { className?: string }) {
  const { t, lang } = useLang();
  const n = t.notify;
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (state === "sending") return;
    setState("sending");
    try {
      const body = new FormData();
      body.append("email_address", email.trim());
      const r = await fetch(`https://app.kit.com/forms/${KIT_FORM_ID}/subscriptions`, {
        method: "POST",
        body,
        headers: { Accept: "application/json" },
      });
      const j = await r.json().catch(() => ({}));
      if (r.ok && (j.status === "success" || j.status === "quarantined")) {
        setState("done");
        window.goatcounter?.count?.({ path: `notify: subscribed (${lang})`, title: "Email sign-up", event: true });
      } else setState("error");
    } catch {
      setState("error");
    }
  }

  return (
    <div className={`border border-gold/30 px-6 py-8 md:px-10 md:py-10 text-center ${className}`}>
      <h3 className="font-display text-2xl md:text-3xl text-foreground">{n.title}</h3>
      <p className="mt-3 text-foreground/60 font-serif text-base md:text-lg">{n.text}</p>
      {state === "done" ? (
        <p className="mt-6 text-gold font-serif text-lg" role="status">{n.done}</p>
      ) : (
        <form onSubmit={submit} className="mt-6 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
          <label htmlFor="notify-email" className="sr-only">{n.placeholder}</label>
          <input
            id="notify-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => { setEmail(e.target.value); if (state === "error") setState("idle"); }}
            placeholder={n.placeholder}
            className="flex-1 min-w-0 bg-transparent border border-gold/40 focus:border-gold outline-none px-4 py-3 font-serif text-base text-foreground placeholder:text-foreground/40"
          />
          <button type="submit" disabled={state === "sending"} className="btn-noir justify-center whitespace-nowrap">
            {state === "sending" ? n.sending : n.button}
          </button>
        </form>
      )}
      {state === "error" && <p className="mt-3 text-sm text-red-300/80 font-sans" role="alert">{n.error}</p>}
    </div>
  );
}
