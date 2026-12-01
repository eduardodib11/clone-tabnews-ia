"use client";

import { useEffect, useState } from "react";

export default function Confete() {
  const [Confetti, setConfetti] = useState(null);
  const [tamanho, setTamanho] = useState(null);

  useEffect(() => {
    // Quem pediu menos movimento ao sistema não recebe a animação (nem o download).
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // O confete é puramente decorativo e só aparece após a hidratação:
    // carregá-lo sob demanda tira a biblioteca do bundle inicial da página.
    let ativo = true;
    import("react-confetti").then((modulo) => {
      if (ativo) setConfetti(() => modulo.default);
    });

    const atualizar = () =>
      setTamanho({ width: window.innerWidth, height: window.innerHeight });
    atualizar();
    window.addEventListener("resize", atualizar, { passive: true });
    return () => {
      ativo = false;
      window.removeEventListener("resize", atualizar);
    };
  }, []);

  if (!Confetti || !tamanho) return null;

  return (
    <Confetti
      width={tamanho.width}
      height={tamanho.height}
      recycle={false}
      numberOfPieces={400}
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
    />
  );
}
