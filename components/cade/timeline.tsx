"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { TrackingEvent } from "@/lib/tracking";
import { cn } from "@/lib/utils";
import { formatDay, formatTime } from "./format";

const PREVIEW_COUNT = 3;

export function Timeline({ events }: { events: TrackingEvent[] }) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? events : events.slice(0, PREVIEW_COUNT);
  const hidden = events.length - PREVIEW_COUNT;

  return (
    <section aria-labelledby="historico">
      <h3 id="historico" className="text-2xl font-extrabold tracking-tight">
        Por onde passou
      </h3>
      <ol id="lista-historico" className="mt-6">
        {visible.map((event, index) => {
          const current = index === 0;
          const day = formatDay(event.at);
          const showDay = index === 0 || day !== formatDay(visible[index - 1].at);
          return (
            <motion.li
              key={event.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: (index % PREVIEW_COUNT) * 0.09 }}
            >
              {showDay && <p className="pb-3 font-bold">{day}</p>}
              <div className="grid grid-cols-[3.25rem_1rem_1fr] gap-x-3">
                <time dateTime={event.at} className="font-mono text-sm leading-6 text-muted-foreground">
                  {formatTime(event.at)}
                </time>
                <span aria-hidden className="relative flex justify-center">
                  {index < visible.length - 1 && <span className="absolute bottom-0 top-3 w-0.5 bg-border" />}
                  <span
                    className={cn(
                      "relative mt-1 size-4 rounded-full border-[3px]",
                      event.status === "exception"
                        ? "border-destructive bg-card"
                        : current
                          ? "border-primary bg-[#ffb3d1]"
                          : "border-border bg-card",
                    )}
                  />
                </span>
                <div className="pb-7">
                  <p className={cn("leading-6", current ? "text-lg font-bold" : "font-semibold")}>{event.title}</p>
                  <p className="text-muted-foreground">
                    {event.detail} {event.place}.
                  </p>
                </div>
              </div>
            </motion.li>
          );
        })}
      </ol>
      {hidden > 0 && (
        <Button variant="outline" aria-expanded={expanded} aria-controls="lista-historico" onClick={() => setExpanded((value) => !value)}>
          {expanded ? "Mostrar só o recente" : `Ver histórico completo (mais ${hidden})`}
        </Button>
      )}
    </section>
  );
}
