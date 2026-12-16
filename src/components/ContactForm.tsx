"use client";

import { useState, type FormEvent } from "react";
import { profile } from "@/content/profile";

type State = "idle" | "sending" | "sent" | "error";

const field =
  "mt-1 w-full rounded-md border border-paper/40 bg-transparent px-3 py-3 text-base text-paper focus:border-orange focus:outline-none";

// お問い合わせフォーム。Web3Forms が受け取り、登録したメールアドレスへ転送する
export function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const key = profile.web3formsKey;

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!key || state === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    data.set("access_key", key);
    data.set("subject", "ポートフォリオからのお問い合わせ");
    setState("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
        signal: AbortSignal.timeout(15000),
      });
      const json: { success?: boolean } = await res.json();
      if (!res.ok || !json.success) throw new Error("send failed");
      form.reset();
      setState("sent");
    } catch {
      setState("error");
    }
  }

  if (!key) {
    return <p className="mt-8 opacity-80">お問い合わせフォームは準備中です。Instagram のDMからご連絡ください。</p>;
  }

  return (
    <form onSubmit={submit} className="mt-8 grid max-w-[34em] gap-4">
      <label className="text-sm font-bold">
        お名前
        <input name="name" required maxLength={100} autoComplete="name" className={field} />
      </label>
      <label className="text-sm font-bold">
        返信先のメールアドレス
        <input name="email" type="email" required maxLength={254} autoComplete="email" pattern="[^@\s]+@[^@\s.]+(\.[^@\s.]+)+" title="example@example.com のような形で入力してください" className={field} />
      </label>
      <label className="text-sm font-bold">
        ご相談の内容
        <textarea name="message" required maxLength={5000} rows={6} className={field} />
      </label>
      {/* ボット対策。人には見えず、チェックされていたら Web3Forms が破棄する */}
      <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden className="hidden" />
      <p className="text-xs opacity-70">入力内容は、送信サービス Web3Forms を経由して届きます。返信以外の目的には使いません。</p>
      <div>
        <button
          type="submit"
          disabled={state === "sending"}
          className="inline-flex min-h-12 items-center rounded-md bg-orange px-6 font-bold text-[#16181b] hover:brightness-110 disabled:opacity-50"
        >
          {state === "sending" ? "送信中…" : "送信する"}
        </button>
      </div>
      <p role="status" className="text-sm font-bold">
        {state === "sent" && "送信しました。ご連絡ありがとうございます。"}
        {state === "error" && "送信できませんでした。時間をおいて試すか、Instagram のDMからご連絡ください。"}
      </p>
    </form>
  );
}
