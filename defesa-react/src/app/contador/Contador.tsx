"use client";

import { useEffect, useState } from "react";

const STORAGE_VALOR_KEY = "contador_valor_v1";
const STORAGE_HISTORICO_KEY = "contador_historico_v1";

function clamp(valor: number) {
  return Math.min(10, Math.max(0, valor));
}

function corDoValor(valor: number) {
  if (valor <= 3) return "text-red-600";
  if (valor <= 7) return "text-amber-500";
  return "text-green-600";
}

export default function Contador() {
  const [valor, setValor] = useState<number>(0);
  const [historico, setHistorico] = useState<number[]>([0]);
  const [carregado, setCarregado] = useState(false);

  useEffect(() => {
    try {
      const salvoValor = localStorage.getItem(STORAGE_VALOR_KEY);
      const salvoHistorico = localStorage.getItem(STORAGE_HISTORICO_KEY);

      if (salvoValor !== null) {
        const parsed = clamp(Number(salvoValor));
        if (!Number.isNaN(parsed)) setValor(parsed);
      }

      if (salvoHistorico) {
        const parsedHist = JSON.parse(salvoHistorico);
        if (Array.isArray(parsedHist)) {
          setHistorico(parsedHist.map((n) => clamp(Number(n))).filter((n) => !Number.isNaN(n)));
        }
      }
    } catch {
      // ignora erros de leitura do localStorage
    } finally {
      setCarregado(true);
    }
  }, []);

  useEffect(() => {
    if (!carregado) return;
    try {
      localStorage.setItem(STORAGE_VALOR_KEY, String(valor));
      localStorage.setItem(STORAGE_HISTORICO_KEY, JSON.stringify(historico));
    } catch {
      // ignora erros de escrita
    }
  }, [valor, historico, carregado]);

  function atualizar(novoValor: number) {
    const limitado = clamp(novoValor);
    setValor(limitado);
    setHistorico((prev) => [...prev, limitado]);
  }

  function handleReset() {
    setValor(0);
    setHistorico([0]);
  }

  return (
    <div className="space-y-4">
      <p className={`text-4xl font-bold ${corDoValor(valor)}`}>{valor}</p>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => atualizar(valor - 1)}
          disabled={valor <= 0}
          className="border px-3 py-1 disabled:opacity-40"
        >
          -1
        </button>
        <button
          type="button"
          onClick={() => atualizar(valor + 1)}
          disabled={valor >= 10}
          className="border px-3 py-1 disabled:opacity-40"
        >
          +1
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="border px-3 py-1"
        >
          Reset
        </button>
      </div>

      <div>
        <h2 className="font-semibold">Histórico</h2>
        <ul className="list-disc pl-5">
          {historico.map((item, idx) => (
            <li key={`${idx}-${item}`}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
