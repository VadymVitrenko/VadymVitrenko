"use client";

import { useEffect, useState } from "react";

function formatarHora(data: Date) {
  return data.toLocaleTimeString("pt-PT", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export default function Relogio() {
  const [hora, setHora] = useState<string>("");

  useEffect(() => {
    setHora(formatarHora(new Date()));

    const id = setInterval(() => {
      setHora(formatarHora(new Date()));
    }, 1000);

    return () => clearInterval(id);
  }, []);

  return (
    <span aria-label="Relógio" className="tabular-nums">
      {hora || "--:--:--"}
    </span>
  );
}
