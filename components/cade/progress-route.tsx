"use client";

import { motion } from "framer-motion";
import { Check, Package, TriangleAlert } from "lucide-react";
import type { Shipment } from "@/lib/tracking";
import { cn } from "@/lib/utils";

const steps = ["Postado", "Em trânsito", "Saiu para entrega", "Entregue"];

export function ProgressRoute({ shipment }: { shipment: Shipment }) {
  const ratio = shipment.step / (steps.length - 1);
  const exception = shipment.status === "exception";
  const Icon = exception ? TriangleAlert : shipment.status === "delivered" ? Check : Package;
  const transition = { duration: 1.3, delay: 0.15, ease: [0.3, 0.7, 0.2, 1] as const };

  return (
    <div>
      <div
        role="progressbar"
        aria-label="Andamento da entrega"
        aria-valuemin={0}
        aria-valuemax={steps.length}
        aria-valuenow={shipment.step + 1}
        aria-valuetext={`${steps[shipment.step]}, etapa ${shipment.step + 1} de ${steps.length}`}
        className="relative mx-6 h-12"
      >
        <div className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 overflow-hidden rounded-full bg-muted">
          <motion.div
            className={cn("h-full origin-left", exception ? "bg-destructive" : "bg-primary")}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: ratio }}
            transition={transition}
          />
        </div>
        <motion.div className="absolute inset-0" initial={{ x: "0%" }} animate={{ x: `${ratio * 100}%` }} transition={transition}>
          <span className={cn("absolute -left-6 grid size-12 place-items-center rounded-md border-2", exception ? "border-destructive bg-card text-destructive" : "border-primary bg-[#ffb3d1] text-primary")}>
            <Icon className="size-6" aria-hidden />
          </span>
        </motion.div>
      </div>
      <ol className="mt-3 flex justify-between text-sm">
        {steps.map((step, index) => (
          <li
            key={step}
            className={cn(
              "w-20 text-center leading-tight first:text-left last:text-right",
              index === shipment.step ? "font-bold" : "text-muted-foreground",
            )}
          >
            {step}
          </li>
        ))}
      </ol>
    </div>
  );
}
