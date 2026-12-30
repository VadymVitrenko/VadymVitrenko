import React from "react";
import tecnologias from "@/app/data/tecnologias.json";
import ContadorPersonalizado from "../components/ContadorPersonalizado";


interface Tecnologia {
  title: string;
  image: string;
  description: string;
  rating: number;
}

export default function TecnologiasPage() {
  const listaTecnologias: Tecnologia[] = tecnologias;

  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <h2 className="mb-6 text-2xl font-bold">Tecnologias Exploradas</h2>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {listaTecnologias.map((tech) => (
          <article
            key={tech.title}
            className="flex flex-col justify-between rounded-xl border border-zinc-200 p-5 shadow-sm"
          >
            <div>
              <div className="mb-4 flex h-16 items-center justify-center">
                <img
                  src={`/tecnologias/${tech.image}`}
                  alt={`Logo ${tech.title}`}
                  width={64}
                  height={64}
                  className="h-14 w-auto object-contain"
                />
              </div>

              <h3 className="text-lg font-semibold">{tech.title}</h3>
              <p className="mt-2 text-sm text-zinc-600">{tech.description}</p>
            </div>

            <p className="mt-4 text-sm font-medium">
              Rating: {"★".repeat(tech.rating)}
              {"☆".repeat(Math.max(0, 5 - tech.rating))} ({tech.rating}/5)
            </p>
            <div className="mt-3">
  <ContadorPersonalizado title={tech.title} />
</div>

          </article>

          
        ))}
      </div>
    </section>
  );
}
