"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";
import { Button } from "@/components/ui/button";
import { celebrationImage } from "@/lib/celebration-image";

type CycleCompleteCardProps = {
  cycle: number;
  onStartNext: () => void;
};

export function CycleCompleteCard({ cycle, onStartNext }: CycleCompleteCardProps) {
  useEffect(() => {
    const end = Date.now() + 1800;
    const frame = () => {
      confetti({ particleCount: 4, angle: 60, spread: 60, origin: { x: 0, y: 0.7 } });
      confetti({ particleCount: 4, angle: 120, spread: 60, origin: { x: 1, y: 0.7 } });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    confetti({ particleCount: 140, spread: 90, origin: { y: 0.6 } });
    frame();
  }, []);

  return (
    <section className="accent-soft mt-6 overflow-hidden rounded-3xl p-5 text-center sm:p-6">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={celebrationImage}
        alt="Cone de festa soltando confetes coloridos"
        className="mx-auto size-36 rounded-3xl object-cover sm:size-44"
      />
      <h2 className="accent-text-strong mt-4 text-xl font-bold sm:text-2xl">
        Você leu a Bíblia inteira! 🎉
      </h2>
      <p className="accent-text mx-auto mt-2 max-w-md text-sm leading-relaxed">
        Que alegria! Capítulo a capítulo, você atravessou a Palavra do
        princípio ao fim — e ela sempre tem algo novo pra revelar. Que tal
        embarcar de novo nessa jornada e descobrir o que Deus preparou pra
        você neste próximo ciclo?
      </p>
      <p className="accent-text-strong mt-3 text-sm font-semibold">
        Ciclo {cycle} concluído ✓
      </p>
      <p className="accent-text mt-1 text-xs">
        Nada é apagado — essa jornada fica guardada em “Suas jornadas”, no
        seu perfil.
      </p>
      <Button
        type="button"
        onClick={onStartNext}
        className="accent-solid mt-5 h-11 rounded-full px-6"
      >
        Começar o ciclo {cycle + 1}
      </Button>
    </section>
  );
}
