import { Eyebrow } from "@/components/section-heading";
import { Reveal } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { BUFAK_URL } from "@/lib/siteConfig";
import { cn } from "@/lib/utils";
import { ArrowUpRight, TrainFront } from "lucide-react";

/** Hinweis auf die BuFaK 2027 in Halle; getöntes Band, verlinkt auf die eigene BuFaK-Seite. */
export function BufakBanner({ className }: { className?: string }) {
  return (
    <Reveal
      as="section"
      variant="scale"
      aria-label="BuFaK 2027 in Halle"
      className={cn(
        "relative grid gap-8 overflow-hidden rounded-[2rem] border border-fsr/40 bg-fsr/10 p-6 sm:p-10 md:grid-cols-[1fr_auto] md:items-end md:gap-12 md:p-14",
        className
      )}
    >
      <TrainFront
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 size-64 text-fsr/10 md:size-80"
      />
      <div className="relative">
        <Eyebrow>84. BuFaK WiWi · Save the Date</Eyebrow>
        <h2
          className="mt-3 text-[clamp(2.6rem,8vw,5rem)] font-black uppercase leading-[0.9] tracking-tighter"
        >
          Nächster Halt:{" "}
          <span className="text-fsr-deep dark:text-fsr">Halle!</span>
        </h2>
        <p className="mt-5 max-w-xl text-muted-foreground md:text-lg">
          Bitte rechtzeitig einsteigen – die 84. Bundesfachschaftenkonferenz
          Wirtschaftswissenschaften kommt nach Halle (Saale). Anmeldung, Programm
          und alle weiteren Infos folgen auf der BuFaK-Seite.
        </p>
        <Button asChild size="lg" className="mt-8 w-full bg-fsr-deep text-white hover:bg-fsr-deep/90 sm:w-auto">
          <a href={BUFAK_URL} target="_blank" rel="noopener noreferrer" data-umami-event="E-CTA-BuFaK">
            Zur BuFaK-Seite <ArrowUpRight className="ml-2 size-4" />
          </a>
        </Button>
      </div>
      <p className="relative flex items-center gap-4 md:flex-col md:items-end md:gap-1 md:text-right">
        <span className="text-5xl font-black leading-none tracking-tighter tabular-nums text-fsr-deep dark:text-fsr sm:text-6xl md:text-7xl">
          6.–9.
        </span>
        <span className="text-xl font-black uppercase leading-tight tracking-tight sm:text-2xl">
          Mai 2027
        </span>
      </p>
    </Reveal>
  );
}
