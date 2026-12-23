"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { findAdapter, normalizeCode } from "@/lib/tracking";
import { IdleGuide, ResultSkeleton, TrackingFailure } from "./result-states";
import { SearchLabel } from "./search-label";
import { ShipmentResult } from "./shipment-result";
import { useTracking } from "./use-tracking";

/** O código consultado mora na URL (?codigo=), então o link pode ser compartilhado. */
export function Tracker() {
  const params = useSearchParams();
  const code = normalizeCode(params.get("codigo") ?? "") || null;
  const { state, retry } = useTracking(code);
  const [value, setValue] = useState(code ?? "");
  const [emptyError, setEmptyError] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  // Mantém o campo em dia com os botões voltar e avançar do navegador.
  useEffect(() => setValue(code ?? ""), [code]);

  function submit(input: string) {
    const next = normalizeCode(input);
    setEmptyError(!next);
    if (!next) {
      focusInput();
      return;
    }
    setValue(next);
    if (next === code) retry();
    else window.history.pushState(null, "", `?codigo=${encodeURIComponent(next)}`);
    // Com formato inválido, o erro aparece junto ao campo; não tiramos a pessoa dali.
    if (findAdapter(next)) resultRef.current?.scrollIntoView({ block: "start" });
  }

  function focusInput() {
    const input = document.getElementById("codigo");
    if (input instanceof HTMLInputElement) {
      input.focus();
      input.select();
    }
  }

  const invalid = state.phase === "error" && state.kind === "invalid_format";
  const error = emptyError
    ? "Digite o código para rastrear."
    : invalid
      ? "Este formato não é de nenhuma transportadora atendida. Veja os formatos aceitos abaixo."
      : undefined;

  return (
    <>
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-[1200px] gap-8 px-5 pb-14 pt-6 sm:px-8 sm:pb-20 lg:grid-cols-[1.05fr_1fr] lg:items-end lg:gap-14">
          <div>
            <h1 className="-ml-1 text-[clamp(6rem,23vw,17rem)] font-extrabold leading-[0.86] tracking-[-0.065em] text-[#ffb3d1] lg:text-[clamp(9.5rem,14vw,12.25rem)]">
              Cadê?
            </h1>
            <p className="mt-6 max-w-[34ch] text-xl leading-snug sm:text-2xl">
              Digite o código e veja onde seu pacote está e quando ele chega.
            </p>
          </div>
          <SearchLabel
            value={value}
            onChange={(next) => {
              setValue(next);
              setEmptyError(false);
            }}
            onSubmit={submit}
            activeCode={code}
            error={error}
          />
        </div>
      </section>

      <div
        ref={resultRef}
        aria-busy={state.phase === "loading"}
        className="mx-auto min-h-[60vh] max-w-[1200px] scroll-mt-4 px-5 py-14 sm:px-8 sm:py-20"
      >
        <p className="sr-only" aria-live="polite">
          {state.phase === "loading" && "Consultando a transportadora"}
          {state.phase === "success" && state.shipment.summary}
        </p>
        {state.phase === "loading" && <ResultSkeleton />}
        {state.phase === "success" && (
          <ShipmentResult key={state.shipment.code} shipment={state.shipment} />
        )}
        {state.phase === "error" && state.kind !== "invalid_format" && (
          <TrackingFailure kind={state.kind} code={code ?? ""} onRetry={retry} onEdit={focusInput} />
        )}
        {(state.phase === "idle" || invalid) && <IdleGuide />}
      </div>
    </>
  );
}
