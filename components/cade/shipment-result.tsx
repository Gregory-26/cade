"use client";

import { Check, Link2 } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import type { Shipment } from "@/lib/tracking";
import { formatDay, formatTime } from "./format";
import { ProgressRoute } from "./progress-route";
import { Timeline } from "./timeline";

type CopyState = "idle" | "copied" | "failed";

function CopyLinkButton() {
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setState("copied");
    } catch {
      setState("failed");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2500);
  }

  const labels = { idle: "Copiar link", copied: "Link copiado", failed: "Copie pela barra de endereço" };
  return (
    <Button variant="outline" onClick={copy}>
      {state === "copied" ? <Check aria-hidden /> : <Link2 aria-hidden />}
      <span aria-live="polite">{labels[state]}</span>
    </Button>
  );
}

export function ShipmentResult({ shipment }: { shipment: Shipment }) {
  const { carrier, estimate } = shipment;
  const details = [
    ["Remetente", shipment.sender],
    ["Origem", shipment.origin],
    ["Destino", shipment.destination],
    ["Peso", `${shipment.weightKg.toLocaleString("pt-BR")} kg`],
  ];

  return (
    <motion.article initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono font-medium">{shipment.code}</p>
        <CopyLinkButton />
      </div>
      <h2 className="mt-6 max-w-[20ch] text-4xl font-extrabold leading-[1.04] tracking-[-0.03em] sm:text-6xl">
        {shipment.summary}
      </h2>

      <div className="mt-10 rounded-lg bg-card p-5 sm:p-8">
        <ProgressRoute shipment={shipment} />
      </div>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <Timeline events={shipment.events} />

        <div className="grid content-start gap-8 lg:sticky lg:top-8 lg:self-start">
          <section aria-labelledby="previsao" className="rounded-lg bg-[#ffb3d1] p-6 text-[#0c2b22]">
            <h3 id="previsao" className="font-bold">
              {estimate ? (shipment.status === "exception" ? "Nova tentativa" : "Previsão de entrega") : "Entrega concluída"}
            </h3>
            <p className="mt-2 text-3xl font-extrabold leading-tight tracking-tight">
              {formatDay(estimate?.from ?? shipment.events[0].at)}
            </p>
            <p className="mt-1 text-lg">
              {estimate
                ? `Entre ${formatTime(estimate.from)} e ${formatTime(estimate.to)}`
                : `Às ${formatTime(shipment.events[0].at)}`}
            </p>
          </section>

          <section aria-labelledby="transportadora">
            <h3 id="transportadora" className="text-xl font-extrabold">
              {carrier.name}
            </h3>
            <p className="mt-1 text-muted-foreground">{carrier.service}</p>
            <p className="mt-3">
              {carrier.phone} (número fictício)
              <span className="block text-sm text-muted-foreground">{carrier.hours}</span>
            </p>
          </section>

          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t pt-6">
            {details.map(([term, value]) => (
              <div key={term}>
                <dt className="text-sm text-muted-foreground">{term}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </motion.article>
  );
}
