import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import Button from "../components/ui/Button";
import QubitrixLogo from "../components/ui/QubitrixLogo";

/**
 * Where the unsubscribe link in outreach emails lands.
 * Two steps on purpose: opening the link changes nothing. Only pressing
 * "Confirm unsubscribe" calls the n8n /unsub-confirm webhook, which marks the
 * sheet row. Mail security scanners open every link in an email, and people tap
 * links by accident; neither presses the button, so neither unsubscribes anyone.
 * Link params: ?e=<email> (current), ?email=<email> or ?id=<row> (older links).
 * Standalone: no Nav/Footer/DockNav/Ask Qubi (see App.tsx GlobalChrome).
 */
const CONFIRM_URL =
  import.meta.env.VITE_UNSUB_CONFIRM_URL ||
  "https://n8n.devikarajnr.fyi/webhook/unsub-confirm";

type State = "ask" | "sending" | "done" | "error";

export default function Unsubscribe() {
  const [params] = useSearchParams();
  const email = (params.get("e") || params.get("email") || "").trim();
  const rowId = (params.get("id") || "").trim();
  const hasTarget = email.includes("@") || /^\d+$/.test(rowId);
  const [state, setState] = useState<State>("ask");

  async function confirm() {
    setState("sending");
    try {
      const res = await fetch(CONFIRM_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ e: email, id: rowId }),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  const done = state === "done";

  return (
    <main
      id="main"
      className="flex min-h-screen flex-col items-center justify-center bg-obsidian-0 px-5 py-16 text-center"
    >
      <QubitrixLogo markSize={40} withWordmark={false} className="mb-8" />

      {done && (
        <div
          className="mb-6 flex h-14 w-14 items-center justify-center rounded-full"
          style={{ background: "color-mix(in srgb, var(--color-volt) 16%, transparent)" }}
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6">
            <path
              d="M5 13l4.5 4.5L19 8"
              fill="none"
              stroke="var(--color-volt-tint)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}

      <p className="hud-label">{done ? "STATUS" : "EMAIL PREFERENCES"}</p>
      <h1 className="metal-text font-display mt-3 text-3xl font-semibold sm:text-4xl" aria-live="polite">
        {done ? "You're unsubscribed" : "Unsubscribe from our emails?"}
      </h1>

      {email && (
        <p className="mt-4 rounded-lg border hairline bg-obsidian-2/60 px-4 py-1.5 font-mono text-xs text-silver-400">
          {email}
        </p>
      )}

      {done ? (
        <p className="mt-4 max-w-sm text-sm leading-relaxed text-silver-400">
          You won't receive any more emails from Qubitrix AI.
        </p>
      ) : !hasTarget ? (
        <p className="mt-4 max-w-sm text-sm leading-relaxed text-silver-400">
          This link is missing your email address. Reply to any of our emails with
          "unsubscribe" and we'll remove you.
        </p>
      ) : (
        <>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-silver-400">
            Press the button below and we'll stop emailing you. If you opened this
            by mistake, just close the page and nothing changes.
          </p>
          {/* Solid volt fill on purpose: the outlined primary button vanished
              into the black page (user feedback). */}
          <button
            type="button"
            onClick={confirm}
            disabled={state === "sending"}
            className="mt-8 inline-flex items-center justify-center rounded-full px-8 py-3 text-sm font-semibold text-white transition-all duration-200 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-plasma)] disabled:opacity-60"
            style={{
              background: "var(--color-volt)",
              boxShadow: "0 0 28px color-mix(in srgb, var(--color-volt) 45%, transparent)",
            }}
          >
            {state === "sending" ? "Unsubscribing..." : "Confirm unsubscribe"}
          </button>
          {state === "error" && (
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-plasma-tint" role="alert">
              Something went wrong. Please try again, or email info@qubitrixai.com.
            </p>
          )}
        </>
      )}

      <div className="glow-card mt-10 w-full max-w-sm px-6 py-5 text-left">
        <p className="hud-label">{done ? "Unsubscribed by mistake?" : "Questions?"}</p>
        <p className="mt-2 text-sm leading-relaxed text-silver-100">
          Email{" "}
          <a href="mailto:info@qubitrixai.com" className="text-volt-tint hover:text-plasma-tint">
            info@qubitrixai.com
          </a>
          {done ? " and we'll add you back." : " and we'll help."}
        </p>
      </div>

      {done && (
        <Button as="a" href="/" variant="ghost" className="mt-8">
          Back to qubitrixai.com
        </Button>
      )}

      <p className="mt-6 font-mono text-[11px] tracking-[0.1em] text-silver-600">
        <Link to="/" className="hover:text-silver-400">
          QUBITRIX AI
        </Link>{" "}
        &middot;{" "}
        <a href="mailto:info@qubitrixai.com" className="hover:text-silver-400">
          info@qubitrixai.com
        </a>
      </p>
    </main>
  );
}
