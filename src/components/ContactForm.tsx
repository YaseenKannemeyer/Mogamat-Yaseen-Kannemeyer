/// <reference types="vite/client" />
"use client";

import React, { useState, useCallback } from "react";
import { useEditor, EditorContent, Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import emailjs from "@emailjs/browser";
import { cn } from "../lib/utils";
import { motion } from "motion/react";

import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Strikethrough,
  List,
  ListOrdered,
  Quote,
  Undo,
  Redo,
  Link as LinkIcon,
  Code,
  Minus,
  Send,
  CheckCircle2,
  XCircle,
  Loader2,
} from "lucide-react";

// ── EmailJS config (reads from Vite env vars) ─────────────────────────────────
const EJS_SERVICE = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EJS_TEMPLATE = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EJS_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

// ── Abuse limits ──────────────────────────────────────────────────────────────
// Client-side only: they stop junk and accidental repeats, not a determined
// attacker calling EmailJS directly. The EmailJS dashboard's allowed origins
// and template escaping are the server-side half.
const MAX_LEN = { name: 100, email: 254, subject: 150, message: 5000 };
const MAX_HTML_LEN = 20000; // EmailJS rejects payloads over ~50 KB
const COOLDOWN_MS = 60_000;
const LAST_SENT_KEY = "contact:lastSentAt";

const secondsUntilNextSend = () => {
  try {
    const last = Number(localStorage.getItem(LAST_SENT_KEY) ?? 0);
    const remaining = COOLDOWN_MS - (Date.now() - last);
    return remaining > 0 ? Math.ceil(remaining / 1000) : 0;
  } catch {
    return 0; // storage blocked (private mode): don't lock the form
  }
};

const markSent = () => {
  try {
    localStorage.setItem(LAST_SENT_KEY, String(Date.now()));
  } catch {
    /* storage blocked: cooldown simply doesn't persist */
  }
};

// ── Social links ──────────────────────────────────────────────────────────────
const SOCIALS = [
  {
    label: "WhatsApp",
    href: "https://wa.link/ekk8rw",
    color: "hover:text-green-400",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-[15px] w-[15px]"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "https://github.com/YaseenKannemeyer",
    color: "hover:text-white",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-[15px] w-[15px]"
      >
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/yaseen-kannemeyer",
    color: "hover:text-blue-400",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-[15px] w-[15px]"
      >
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/yaseenkannemeyer",
    color: "hover:text-pink-400",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-[15px] w-[15px]"
      >
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
];

// ── Toolbar Button ────────────────────────────────────────────────────────────
const ToolbarButton = ({
  onClick,
  active,
  title,
  children,
}: {
  onClick: () => void;
  active?: boolean;
  title: string;
  children: React.ReactNode;
}) => (
  <button
    type="button"
    title={title}
    aria-label={title}
    aria-pressed={active}
    onClick={onClick}
    className={cn(
      "flex items-center justify-center rounded px-2 py-1.5 transition-all duration-150",
      active
        ? "bg-blue-500/20 text-blue-500 ring-1 ring-inset ring-blue-500/30"
        : "text-neutral-400 hover:bg-white/6 hover:text-neutral-200",
    )}
  >
    {children}
  </button>
);

const ToolbarDivider = () => <div className="mx-0.5 h-4 w-px bg-white/10" />;

// ── Editor Toolbar ────────────────────────────────────────────────────────────
const EditorToolbar = ({ editor }: { editor: Editor | null }) => {
  const [, forceUpdate] = useState({});

  React.useEffect(() => {
    if (!editor) return;

    const update = () => forceUpdate({});

    editor.on("selectionUpdate", update);
    editor.on("transaction", update);

    return () => {
      editor.off("selectionUpdate", update);
      editor.off("transaction", update);
    };
  }, [editor]);

  const setLink = useCallback(() => {
    if (!editor) return;
    const prev = editor.getAttributes("link").href;
    const url = window.prompt("URL", prev);
    if (url === null) return;
    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  }, [editor]);

  if (!editor) return null;

  return (
    <div className="flex flex-wrap items-center gap-0.5 border-b border-white/8 bg-white/3 px-2 py-1.5">
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleBold().run()}
        active={editor.isActive("bold")}
        title="Bold"
      >
        <Bold size={13} />
      </ToolbarButton>
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleItalic().run()}
        active={editor.isActive("italic")}
        title="Italic"
      >
        <Italic size={13} />
      </ToolbarButton>
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleUnderline().run()}
        active={editor.isActive("underline")}
        title="Underline"
      >
        <UnderlineIcon size={13} />
      </ToolbarButton>
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleStrike().run()}
        active={editor.isActive("strike")}
        title="Strikethrough"
      >
        <Strikethrough size={13} />
      </ToolbarButton>
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleCode().run()}
        active={editor.isActive("code")}
        title="Code"
      >
        <Code size={13} />
      </ToolbarButton>
      <ToolbarDivider />
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        active={editor.isActive("bulletList")}
        title="Bullet List"
      >
        <List size={13} />
      </ToolbarButton>

      <ToolbarButton
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        active={editor.isActive("orderedList")}
        title="Ordered List"
      >
        <ListOrdered size={13} />
      </ToolbarButton>
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
        active={editor.isActive("blockquote")}
        title="Blockquote"
      >
        <Quote size={13} />
      </ToolbarButton>
      <ToolbarButton
        onClick={() => editor.chain().focus().setHorizontalRule().run()}
        active={false}
        title="Divider"
      >
        <Minus size={13} />
      </ToolbarButton>
      <ToolbarButton
        onClick={setLink}
        active={editor.isActive("link")}
        title="Link"
      >
        <LinkIcon size={13} />
      </ToolbarButton>
      <ToolbarDivider />
      <ToolbarButton
        onClick={() => editor.chain().focus().undo().run()}
        active={false}
        title="Undo"
      >
        <Undo size={13} />
      </ToolbarButton>
      <ToolbarButton
        onClick={() => editor.chain().focus().redo().run()}
        active={false}
        title="Redo"
      >
        <Redo size={13} />
      </ToolbarButton>
    </div>
  );
};

// ── Helpers ───────────────────────────────────────────────────────────────────
// DOMParser builds an inert document: no scripts run and no resources
// (e.g. <img onerror>) load, unlike innerHTML on a live-document element.
const htmlToPlainText = (html: string) =>
  new DOMParser().parseFromString(html, "text/html").body.textContent ?? "";

const inputCls =
  "w-full rounded-lg border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-neutral-100 placeholder-neutral-600 outline-none transition-all duration-200 focus:border-blue-500/40 focus:bg-white/[0.07] focus:ring-2 focus:ring-blue-500/10";

const labelCls =
  "text-[10.5px] font-semibold uppercase tracking-[0.18em] text-neutral-400";

// htmlFor gives a real <label>; labelId is for the rich-text editor, which a
// <label> can't point at (it isn't an input), so it uses aria-labelledby.
const Field = ({
  label,
  htmlFor,
  labelId,
  children,
  className,
}: {
  label: string;
  htmlFor?: string;
  labelId?: string;
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={cn("flex flex-col gap-1.5", className)}>
    {htmlFor ? (
      <label htmlFor={htmlFor} className={labelCls}>
        {label}
      </label>
    ) : (
      <span id={labelId} className={labelCls}>
        {label}
      </span>
    )}
    {children}
  </div>
);

// ── Main Component ────────────────────────────────────────────────────────────
export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [honeypot, setHoneypot] = useState(""); // humans never see this field
  const [sent, setSent] = useState<"idle" | "sending" | "error" | "done">(
    "idle",
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        link: false,
        underline: false,
        bulletList: {
          keepMarks: true,
          keepAttributes: false,
        },
        orderedList: {
          keepMarks: true,
          keepAttributes: false,
        },
      }),
      Underline,
      Link.configure({ openOnClick: false }),
      Placeholder.configure({ placeholder: "Write your message…" }),
    ],
    editorProps: {
      attributes: {
        class:
          "prose prose-sm prose-invert max-w-none min-h-[130px] px-3.5 py-3 text-sm text-neutral-200 focus:outline-none",
        role: "textbox",
        "aria-multiline": "true",
        "aria-labelledby": "contact-message-label",
      },
    },
  });

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editor || sent === "sending") return;
    setErrorMsg(null);

    const messageHtml = editor.getHTML();
    const messagePlain = htmlToPlainText(messageHtml).trim();
    const fromName = name.trim();
    const fromEmail = email.trim();
    const subjectLine = subject.trim();

    // A bot filled the hidden field: report success so it moves on, send nothing.
    if (honeypot) {
      setSent("done");
      return;
    }

    const problem = !fromName || !subjectLine
      ? "Please fill in your name and a subject."
      : !messagePlain
        ? "Please write a message."
        : fromName.length > MAX_LEN.name ||
            fromEmail.length > MAX_LEN.email ||
            subjectLine.length > MAX_LEN.subject
          ? "One of the fields is too long."
          : messagePlain.length > MAX_LEN.message ||
              messageHtml.length > MAX_HTML_LEN
            ? `Please keep your message under ${MAX_LEN.message.toLocaleString()} characters.`
            : null;
    const wait = problem ? 0 : secondsUntilNextSend();

    if (problem || wait) {
      setErrorMsg(
        problem ??
          `You just sent a message. You can send another in ${wait}s.`,
      );
      return;
    }

    setSent("sending");

    try {
      await emailjs.send(
        EJS_SERVICE,
        EJS_TEMPLATE,
        {
          from_name: fromName,
          from_email: fromEmail,
          subject: subjectLine,
          message: messagePlain,
          message_html: messageHtml,
        },
        EJS_KEY,
      );

      markSent();
      setSent("done");
      setTimeout(() => {
        setSent("idle");
        setName("");
        setEmail("");
        setSubject("");
        editor.commands.clearContent();
      }, 3000);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : typeof err === "object" && err !== null && "text" in err
            ? String((err as { text: unknown }).text)
            : "Something went wrong";
      setErrorMsg(msg);
      setSent("error");
      setTimeout(() => {
        setSent("idle");
        setErrorMsg(null);
      }, 5000);
    }
  };

  return (
    <div className="relative mx-auto w-full max-w-xl overflow-hidden rounded-2xl border border-white/8 bg-[#0d0d0d] shadow-2xl shadow-black/70">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-72 -translate-x-1/2 rounded-full bg-blue-500/8 blur-3xl" />

      {/* Header */}
      <div className="relative flex items-start justify-between border-b border-white/[0.07] px-7 py-6">
        <div>
          <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.22em] text-blue-500/80">
            Get in touch
          </p>
          <h2 className="text-[22px] font-light tracking-tight text-white">
            Let&apos;s talk
          </h2>
          <p className="mt-1 text-[13px] text-neutral-500">
            Send me a message — I'll reply promptly.
          </p>
        </div>
        <div className="flex items-center gap-3.5 pt-0.5">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              title={s.label}
              aria-label={s.label}
              className={cn(
                "text-neutral-600 transition-colors duration-200",
                s.color,
              )}
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSend} className="relative space-y-4 px-7 py-6">
        <div className="grid grid-cols-2 gap-3.5">
          <Field label="Name" htmlFor="contact-name">
            <input
              id="contact-name"
              name="name"
              autoComplete="name"
              className={inputCls}
              placeholder="Jane Smith"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={MAX_LEN.name}
              required
            />
          </Field>
          <Field label="Email" htmlFor="contact-email">
            <input
              id="contact-email"
              name="email"
              autoComplete="email"
              className={inputCls}
              placeholder="jane@example.com"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              maxLength={MAX_LEN.email}
              required
            />
          </Field>
        </div>

        <Field label="Subject" htmlFor="contact-subject">
          <input
            id="contact-subject"
            name="subject"
            className={inputCls}
            placeholder="What's this about?"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            maxLength={MAX_LEN.subject}
            required
          />
        </Field>

        {/* Honeypot: off-screen and out of the tab order. Bots fill every
            input; a value here means the submission is dropped. */}
        <div aria-hidden="true" className="sr-only">
          <input
            type="text"
            name="b_hp"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <Field label="Message" labelId="contact-message-label">
          <div className="overflow-hidden rounded-lg border border-white/10 bg-white/5 transition-all duration-200 focus-within:border-blue-500/40 focus-within:ring-2 focus-within:ring-blue-500/10">
            <EditorToolbar editor={editor} />
            <EditorContent editor={editor} />
          </div>
        </Field>

        {errorMsg && (
          <p
            role="alert"
            className="rounded-lg border border-red-500/20 bg-red-500/10 px-3.5 py-2 text-[12px] text-red-400"
          >
            {errorMsg}
          </p>
        )}

        <motion.button
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.9, y: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
          type="submit"
          disabled={sent === "sending" || sent === "done"}
          className={cn(
            "flex h-10 w-full items-center justify-center gap-2 rounded-lg text-sm font-semibold tracking-wide transition-all duration-200 active:scale-[0.99]",
            sent === "done"
              ? "bg-emerald-600 text-white"
              : sent === "error"
                ? "bg-red-600/80 text-white"
                : "bg-blue-500 text-black hover:bg-blue-400",
          )}
        >
          {sent === "idle" && (
            <>
              <Send size={13} /> Send message
            </>
          )}
          {sent === "sending" && (
            <>
              <Loader2 size={13} className="animate-spin" /> Sending…
            </>
          )}
          {sent === "done" && (
            <>
              <CheckCircle2 size={13} /> Sent!
            </>
          )}
          {sent === "error" && (
            <>
              <XCircle size={13} /> Failed — try again
            </>
          )}
        </motion.button>

        <div className="flex items-center justify-between pt-0.5">
          <p className="text-[11px] text-neutral-400">
            Sent via <span className="text-neutral-300">EmailJS</span> ·{" "}
            <a
              href="/privacy.html"
              className="text-neutral-300 underline underline-offset-2 hover:text-blue-400"
            >
              Privacy notice
            </a>
          </p>
          <div className="flex items-center gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                title={s.label}
                aria-label={s.label}
                className={cn(
                  "text-neutral-700 transition-colors duration-200",
                  s.color,
                )}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </form>
    </div>
  );
}
