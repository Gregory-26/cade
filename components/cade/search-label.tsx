"use client";

import { ArrowRight } from "lucide-react";
import type { FormEvent } from "react";
import { exampleCodes } from "@/lib/tracking/mock-adapters";
import { cn } from "@/lib/utils";

const bars = [3, 1, 2, 1, 4, 1, 1, 3, 2, 1, 1, 4, 2, 1, 3, 1, 1, 2, 4, 1, 2, 1, 3];

type SearchLabelProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (code: string) => void;
  activeCode: string | null;
  error?: string;
};

/** O campo de busca é a própria etiqueta do pacote. */
export function SearchLabel({ value, onChange, onSubmit, activeCode, error }: SearchLabelProps) {
  function submit(event: FormEvent) {
    event.preventDefault();
    onSubmit(value);
  }

  return (
    <div>
      <form noValidate onSubmit={submit} className="rounded-lg bg-card p-5 text-foreground sm:p-7">
        <div className="flex items-start justify-between gap-6">
          <label htmlFor="codigo" className="text-lg font-bold">
            Código de rastreio
          </label>
          <div aria-hidden className="flex h-9 gap-[2px]">
            {bars.map((width, index) => (
              <span key={index} className="h-full bg-foreground" style={{ width }} />
            ))}
          </div>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]">
          <input
            id="codigo"
            name="codigo"
            value={value}
            onChange={(event) => onChange(event.target.value.toUpperCase())}
            placeholder="RS48210937BR"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            aria-invalid={!!error}
            aria-describedby={error ? "codigo-erro" : undefined}
            className="h-16 w-full min-w-0 rounded-md border-2 bg-background px-4 font-mono text-xl font-medium placeholder:text-muted-foreground/70 aria-invalid:border-destructive sm:text-2xl"
          />
          <button type="submit" className="flex h-16 items-center justify-center gap-2 rounded-md bg-primary px-7 text-lg font-bold text-primary-foreground transition-[background-color,transform] hover:bg-primary/88 active:translate-y-px">
            Rastrear
            <ArrowRight className="size-5" aria-hidden />
          </button>
        </div>
        {error && (
          <p id="codigo-erro" role="alert" className="mt-3 font-medium text-destructive">
            {error}
          </p>
        )}
      </form>

      <div className="mt-6">
        <p id="exemplos" className="font-medium text-primary-foreground">
          Sem código? Teste um destes, todos simulados:
        </p>
        <div role="group" aria-labelledby="exemplos" className="mt-3 flex flex-wrap gap-2">
          {exampleCodes.map(({ code, label }) => (
            <button
              key={code}
              type="button"
              aria-pressed={activeCode === code}
              onClick={() => onSubmit(code)}
              className={cn(
                "grid min-h-13 rounded-md border px-3 py-2 text-left leading-tight transition-colors",
                activeCode === code
                  ? "border-[#ffb3d1] bg-[#ffb3d1] text-[#0c2b22]"
                  : "border-primary-foreground/35 text-primary-foreground hover:border-[#ffb3d1]",
              )}
            >
              <span className="text-sm font-bold">{label}</span>
              <span className="font-mono text-xs">{code}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
