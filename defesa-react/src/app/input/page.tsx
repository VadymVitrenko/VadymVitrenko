"use client";

import { useState } from "react";

type Tarefa = {
  id: number;
  texto: string;
  categoria: string;
};

const CATEGORIAS = [
  "React",
  "Next.js",
  "TypeScript",
  "CSS / Tailwind",
  "HTML",
  "Git / GitHub",
];

export default function InputPage() {
  const [textoLivre, setTextoLivre] = useState("");
  const [categoria, setCategoria] = useState(CATEGORIAS[0]);
  const [novaTarefa, setNovaTarefa] = useState("");
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const [editandoId, setEditandoId] = useState<number | null>(null);
  const [textoEdicao, setTextoEdicao] = useState("");

  function adicionarTarefa() {
    const limpo = novaTarefa.trim();
    if (!limpo) return;

    setTarefas((prev) => [
      ...prev,
      { id: Date.now(), texto: limpo, categoria },
    ]);
    setNovaTarefa("");
  }

  function iniciarEdicao(tarefa: Tarefa) {
    setEditandoId(tarefa.id);
    setTextoEdicao(tarefa.texto);
  }

  function guardarEdicao(id: number) {
    const limpo = textoEdicao.trim();
    if (!limpo) return;

    setTarefas((prev) =>
      prev.map((t) => (t.id === id ? { ...t, texto: limpo } : t))
    );
    setEditandoId(null);
    setTextoEdicao("");
  }

  function apagarTarefa(id: number) {
    setTarefas((prev) => prev.filter((t) => t.id !== id));
    if (editandoId === id) {
      setEditandoId(null);
    }
  }

  return (
    <main className="mx-auto max-w-2xl space-y-6 p-6">
      <h1 className="text-2xl font-bold">Input</h1>

      {/* Input de texto com espelho em baixo */}
      <section className="space-y-2 border p-4">
        <label htmlFor="texto-espelho" className="block font-semibold">
          Texto em tempo real
        </label>
        <input
          id="texto-espelho"
          type="text"
          value={textoLivre}
          onChange={(e) => setTextoLivre(e.target.value)}
          placeholder="Escreve alguma coisa..."
          className="w-full border px-3 py-2"
        />
        <p className="text-sm text-neutral-600">
          Texto digitado: <span className="font-medium">{textoLivre}</span>
        </p>
      </section>

      {/* Seletor de tecnologia / categoria + inserir tarefa */}
      <section className="space-y-3 border p-4">
        <h2 className="font-semibold">Lista de tarefas</h2>

        <div className="flex flex-wrap gap-2">
          <select
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            aria-label="Categoria ou tecnologia"
            className="border px-3 py-2"
          >
            {CATEGORIAS.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <input
            type="text"
            value={novaTarefa}
            onChange={(e) => setNovaTarefa(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") adicionarTarefa();
            }}
            placeholder="Nova tarefa..."
            className="flex-1 border px-3 py-2"
          />

          <button
            type="button"
            onClick={adicionarTarefa}
            className="border px-4 py-2 font-medium"
          >
            Inserir
          </button>
        </div>

        <ul className="space-y-2">
          {tarefas.map((tarefa) => (
            <li
              key={tarefa.id}
              className="flex items-center justify-between gap-2 border p-2"
            >
              {editandoId === tarefa.id ? (
                <div className="flex flex-1 gap-2">
                  <input
                    type="text"
                    value={textoEdicao}
                    onChange={(e) => setTextoEdicao(e.target.value)}
                    className="flex-1 border px-2 py-1"
                  />
                  <button
                    type="button"
                    onClick={() => guardarEdicao(tarefa.id)}
                    className="border px-2 py-1 text-sm"
                  >
                    Guardar
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditandoId(null)}
                    className="border px-2 py-1 text-sm"
                  >
                    Cancelar
                  </button>
                </div>
              ) : (
                <>
                  <div>
                    <span className="mr-2 border px-2 py-0.5 text-xs">
                      {tarefa.categoria}
                    </span>
                    <span>{tarefa.texto}</span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => iniciarEdicao(tarefa)}
                      className="border px-2 py-1 text-sm"
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      onClick={() => apagarTarefa(tarefa.id)}
                      className="border px-2 py-1 text-sm"
                    >
                      Apagar
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
