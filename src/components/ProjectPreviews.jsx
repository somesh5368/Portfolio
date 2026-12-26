"use client";
import Image from "next/image";

function LandlogyPreview() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0c0c10] p-5 flex flex-col justify-between select-none">
      {/* Subtle radial glow */}
      <div className="pointer-events-none absolute -top-16 right-0 h-44 w-44 rounded-full bg-emerald-500/10 blur-3xl" />

      {/* Top chrome */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] text-zinc-500">
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          monorepo / architecture
        </span>
        <span className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 text-zinc-400">
          ACID TX
        </span>
      </div>

      {/* Node topology */}
      <div className="relative z-10 my-auto space-y-2.5 pt-2">
        {/* Clients */}
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-white/10 bg-[#141419] px-3 py-2">
            <p className="font-mono text-[10px] text-emerald-400">seller-website</p>
            <p className="text-[11px] text-zinc-300 mt-0.5">Intake &amp; Portal</p>
          </div>
          <div className="rounded-lg border border-white/10 bg-[#141419] px-3 py-2">
            <p className="font-mono text-[10px] text-sky-400">admin-crm</p>
            <p className="text-[11px] text-zinc-300 mt-0.5">TS Dashboard</p>
          </div>
        </div>

        {/* Connector */}
        <div className="flex justify-around px-10">
          <div className="h-3 w-px bg-gradient-to-b from-white/25 to-emerald-400/60" />
          <div className="h-3 w-px bg-gradient-to-b from-white/25 to-emerald-400/60" />
        </div>

        {/* API */}
        <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/[0.06] px-3.5 py-2.5 flex items-center justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
              backend / express api
            </p>
            <p className="text-[11px] text-zinc-200 mt-0.5">
              JWT · OTP Auth · RBAC · Audit Logs
            </p>
          </div>
          <span className="font-mono text-[10px] text-emerald-300/90 border border-emerald-400/30 rounded px-1.5 py-0.5">
            12 tests
          </span>
        </div>

        {/* Connector */}
        <div className="flex justify-center">
          <div className="h-3 w-px bg-gradient-to-b from-emerald-400/60 to-white/20" />
        </div>

        {/* Infra */}
        <div className="grid grid-cols-3 gap-1.5 text-center font-mono text-[10px]">
          <div className="rounded border border-white/10 bg-[#141419] py-1.5 text-zinc-300">
            PostgreSQL
          </div>
          <div className="rounded border border-white/10 bg-[#141419] py-1.5 text-zinc-400">
            Brevo / SMS
          </div>
          <div className="rounded border border-white/10 bg-[#141419] py-1.5 text-zinc-400">
            Web Push
          </div>
        </div>
      </div>
    </div>
  );
}

function WhatsappPipelinePreview() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0c0c10] p-5 flex flex-col justify-between select-none">
      <div className="pointer-events-none absolute -bottom-16 -left-8 h-44 w-44 rounded-full bg-emerald-500/10 blur-3xl" />

      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] text-zinc-500">
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          langgraph / stategraph
        </span>
        <span className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 text-zinc-400">
          POST /webhook
        </span>
      </div>

      {/* Fan-out / fan-in diagram */}
      <div className="relative z-10 my-auto space-y-2.5 pt-2">
        <div className="flex items-center justify-center">
          <div className="rounded-full border border-white/15 bg-[#141419] px-3.5 py-1 font-mono text-[10px] text-zinc-300">
            Twilio Signature Check &rarr; START
          </div>
        </div>

        {/* Fan-out connectors */}
        <div className="grid grid-cols-2 px-10">
          <div className="h-3 border-l border-t border-emerald-400/40 rounded-tl-md" />
          <div className="h-3 border-r border-t border-amber-400/40 rounded-tr-md" />
        </div>

        {/* Parallel agents */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/[0.06] px-3 py-2">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[10px] text-emerald-400">forNode</p>
              <span className="font-mono text-[9px] text-emerald-300/70">||</span>
            </div>
            <p className="text-[11px] text-zinc-200 mt-0.5">Advocate Agent</p>
          </div>
          <div className="rounded-lg border border-amber-500/30 bg-amber-500/[0.06] px-3 py-2">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[10px] text-amber-400">againstNode</p>
              <span className="font-mono text-[9px] text-amber-300/70">||</span>
            </div>
            <p className="text-[11px] text-zinc-200 mt-0.5">Critic Agent</p>
          </div>
        </div>

        {/* Fan-in connectors */}
        <div className="grid grid-cols-2 px-10">
          <div className="h-3 border-l border-b border-white/20 rounded-bl-md" />
          <div className="h-3 border-r border-b border-white/20 rounded-br-md" />
        </div>

        {/* Judge node */}
        <div className="rounded-lg border border-white/15 bg-[#15151b] px-3.5 py-2 flex items-center justify-between">
          <div>
            <p className="font-mono text-[10px] text-zinc-400">judgeNode · Claude</p>
            <p className="text-[11px] text-zinc-100 mt-0.5">Synthesized Verdict &rarr; TwiML</p>
          </div>
          <span className="font-mono text-[9px] text-emerald-400 border border-emerald-500/30 rounded px-1.5 py-0.5">
            200 OK
          </span>
        </div>
      </div>
    </div>
  );
}

function WhisprChatPreview() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0c0c10] p-4 flex flex-col justify-between select-none">
      <div className="pointer-events-none absolute top-0 right-10 h-36 w-36 rounded-full bg-emerald-500/10 blur-3xl" />

      {/* Mini app chrome */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/[0.07] pb-2.5">
        <div className="flex items-center gap-2.5">
          <div className="relative h-7 w-7 rounded-full bg-gradient-to-br from-emerald-500/40 to-zinc-800 border border-white/15 flex items-center justify-center font-mono text-[10px] text-white">
            SP
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-[#0c0c10]" />
          </div>
          <div>
            <p className="text-xs font-medium text-zinc-100 leading-tight">Whispr Live Room</p>
            <p className="font-mono text-[9px] text-emerald-400">Socket.io · connected</p>
          </div>
        </div>
        <span className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[9px] text-zinc-400">
          WS + REST
        </span>
      </div>

      {/* Chat bubbles */}
      <div className="relative z-10 my-auto space-y-2 py-3 text-[11px]">
        <div className="max-w-[78%] rounded-xl rounded-tl-sm border border-white/10 bg-[#15151b] px-3 py-2 text-zinc-200">
          Socket handshake verified — messages sync in real time.
          <span className="block text-right font-mono text-[9px] text-zinc-500 mt-1">10:42</span>
        </div>

        <div className="ml-auto max-w-[78%] rounded-xl rounded-tr-sm border border-emerald-500/25 bg-emerald-500/15 px-3 py-2 text-emerald-50">
          Cloudinary image stream shipped too. Zero temp files on disk.
          <span className="block text-right font-mono text-[9px] text-emerald-300/80 mt-1">
            10:43 ✓✓
          </span>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#15151b] px-3 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-zinc-400 animate-bounce [animation-delay:-0.2s]" />
          <span className="h-1.5 w-1.5 rounded-full bg-zinc-400 animate-bounce [animation-delay:-0.1s]" />
          <span className="h-1.5 w-1.5 rounded-full bg-zinc-400 animate-bounce" />
          <span className="font-mono text-[9px] text-zinc-500 ml-1">typing</span>
        </div>
      </div>

      {/* Subtle composer bar */}
      <div className="relative z-10 flex items-center justify-between rounded-lg border border-white/10 bg-[#131318] px-3 py-1.5 font-mono text-[10px] text-zinc-500">
        <span>Message · presence synced</span>
        <span className="text-emerald-400">JWT</span>
      </div>
    </div>
  );
}

export default function ProjectPreview({ project }) {
  if (project.previewType === "landlogy-architecture") {
    return <LandlogyPreview />;
  }
  if (project.previewType === "whatsapp-pipeline") {
    return <WhatsappPipelinePreview />;
  }
  if (project.previewType === "whispr-chat") {
    return <WhisprChatPreview />;
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0c0c10] p-3 pb-0 flex flex-col">
      {/* Dark browser chrome */}
      <div className="flex items-center gap-1.5 rounded-t-lg border border-b-0 border-white/10 bg-[#15151b] px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-zinc-600" />
        <span className="h-2 w-2 rounded-full bg-zinc-600" />
        <span className="h-2 w-2 rounded-full bg-zinc-600" />
        <span className="ml-2 truncate font-mono text-[10px] text-zinc-500">
          {project.liveLink ? project.liveLink.replace(/^https?:\/\//, "") : "preview"}
        </span>
      </div>
      <div className="relative flex-1 overflow-hidden border-x border-white/10 bg-zinc-900">
        <Image
          src={project.image}
          alt={project.imageAlt || project.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className={`transition-transform duration-500 ${
            project.imageClassName ||
            "object-cover object-top group-hover:scale-[1.03]"
          }`}
        />
      </div>
    </div>
  );
}
