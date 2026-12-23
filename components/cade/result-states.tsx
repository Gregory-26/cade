import { RotateCw, SearchX, WifiOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export function ResultSkeleton() {
  return (
    <div>
      <div className="flex justify-between">
        <Skeleton className="h-6 w-40" />
        <Skeleton className="h-11 w-32" />
      </div>
      <Skeleton className="mt-6 h-11 w-full max-w-xl sm:h-16" />
      <Skeleton className="mt-3 h-11 w-3/5 max-w-sm sm:h-16" />
      <Skeleton className="mt-10 h-36 w-full" />
      <div className="mt-12 grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <div className="grid gap-6">
          {[0, 1, 2].map((row) => (
            <Skeleton key={row} className="h-16" />
          ))}
        </div>
        <Skeleton className="h-36" />
      </div>
    </div>
  );
}

type TrackingFailureProps = {
  kind: "not_found" | "unavailable";
  code: string;
  onRetry: () => void;
  onEdit: () => void;
};

export function TrackingFailure({ kind, code, onRetry, onEdit }: TrackingFailureProps) {
  const notFound = kind === "not_found";
  const Icon = notFound ? SearchX : WifiOff;
  return (
    <div role="alert" className="grid gap-6 sm:grid-cols-[auto_1fr] sm:gap-10">
      <span className="grid size-20 place-items-center rounded-lg bg-[#ffb3d1] text-[#0c2b22]">
        <Icon className="size-9" aria-hidden />
      </span>
      <div>
        <h2 className="max-w-[20ch] text-4xl font-extrabold leading-[1.04] tracking-[-0.03em] sm:text-5xl">
          {notFound ? "Ainda não há nada com este código." : "A transportadora não respondeu."}
        </h2>
        <p className="mt-4 max-w-[54ch] text-lg leading-relaxed text-muted-foreground">
          {notFound
            ? `Confira se ${code} está igual ao do comprovante. Se o envio é de hoje, a primeira atualização pode levar até 24 horas.`
            : `Seu código ${code} é válido, mas a consulta falhou. Tente de novo em instantes.`}
        </p>
        <Button size="lg" className="mt-6" onClick={notFound ? onEdit : onRetry}>
          {notFound ? (
            "Corrigir código"
          ) : (
            <>
              <RotateCw aria-hidden />
              Tentar de novo
            </>
          )}
        </Button>
      </div>
    </div>
  );
}

export function IdleGuide() {
  const formats = [
    { carrier: "Rota Sul Encomendas", format: "RS + 8 números + BR" },
    { carrier: "Veloz Cargas", format: "VLZ + 6 números" },
    { carrier: "Expresso Araucária", format: "ARA + 8 números" },
  ];
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
      <div>
        <h2 className="max-w-[14ch] text-4xl font-extrabold leading-[1.04] tracking-[-0.03em] sm:text-5xl">
          O código diz quem está com o pacote.
        </h2>
        <p className="mt-5 max-w-[44ch] text-lg leading-relaxed text-muted-foreground">
          Ele vem no e-mail da compra ou no comprovante da agência. Pelo formato, o Cadê reconhece a
          transportadora sozinho.
        </p>
      </div>
      <dl className="self-end border-t-2 border-foreground">
        {formats.map(({ carrier, format }) => (
          <div key={carrier} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b py-5">
            <dt className="text-xl font-bold">{carrier}</dt>
            <dd className="font-mono text-muted-foreground">{format}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
