"use client";

import { useEffect, useState } from "react";

type ContadorPersonalizadoProps = {
  title: string;
};

export default function ContadorPersonalizado({
  title,
}: ContadorPersonalizadoProps) {
  const storageKey = `likes_${title}`;
  const [likes, setLikes] = useState<number>(0);
  const [carregado, setCarregado] = useState(false);

  useEffect(() => {
    try {
      const salvo = localStorage.getItem(storageKey);
      if (salvo !== null) {
        const parsed = Number(salvo);
        if (!Number.isNaN(parsed)) {
          setLikes(parsed);
        }
      }
    } catch {
      // ignora erro de leitura
    } finally {
      setCarregado(true);
    }
  }, [storageKey]);

  useEffect(() => {
    if (!carregado) return;
    try {
      localStorage.setItem(storageKey, String(likes));
    } catch {
      // ignora erro de escrita
    }
  }, [likes, carregado, storageKey]);

  return (
    <button
      type="button"
      onClick={() => setLikes((prev) => prev + 1)}
      className="border px-3 py-1 rounded"
    >
      Likes: {likes}
    </button>
  );
}
