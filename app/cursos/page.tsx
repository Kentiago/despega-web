import Link from "next/link";
import { Suspense } from "react";
import { supabase } from "@/lib/supabase";

type Props = { searchParams: Promise<{ ruta?: string }> };

const filtros = [
  { slug: "", nombre: "Todas" },
  { slug: "exploradores", nombre: "Exploradores · 8 a 10" },
  { slug: "constructores", nombre: "Constructores · 11 a 13" },
  { slug: "ingenieros", nombre: "Ingenieros · 14 a 16" },
];

export default function CursosPage({ searchParams }: Props) {
  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="font-titulo text-5xl font-extrabold mb-2">Catálogo de cursos</h1>
      <p className="text-lg text-gris mb-6">
        Elige por edad. Cada curso termina con un proyecto y una insignia.
      </p>
      <Suspense fallback={<p className="text-gris">Cargando cursos…</p>}>
        <ListaCursos searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function ListaCursos({ searchParams }: Props) {
  const { ruta = "" } = await searchParams;

  const { data, error } = await supabase
    .from("cursos")
    .select("id, slug, titulo, descripcion, tema, nivel, lecciones, horas, rutas(slug, nombre, edad_min, edad_max, color)")
    .order("id");

  if (error) {
    return <p className="text-coral font-bold">No se pudieron cargar los cursos: {error.message}</p>;
  }

  const todos = (data ?? []).map((c) => ({
    ...c,
    ruta: Array.isArray(c.rutas) ? c.rutas[0] : c.rutas,
  }));
  const cursos = ruta ? todos.filter((c) => c.ruta?.slug === ruta) : todos;

  return (
    <>
      <nav aria-label="Filtrar por ruta" className="flex flex-wrap gap-2 mb-8">
        {filtros.map((f) => (
          <Link
            key={f.slug}
            href={f.slug ? `/cursos?ruta=${f.slug}` : "/cursos"}
            scroll={false}
            className={`px-4 py-2 rounded-full border-2 font-extrabold ${
              ruta === f.slug ? "bg-noche text-white border-noche" : "bg-white border-[#C9D8F2]"
            }`}
          >
            {f.nombre}
          </Link>
        ))}
      </nav>

      <p className="font-bold text-gris mb-4">{cursos.length} cursos encontrados</p>

      {cursos.length === 0 && (
        <p className="text-gris">No hay cursos en esta ruta todavía.</p>
      )}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cursos.map((c) => (
          <article key={c.id} className="bg-white rounded-3xl border-2 border-[#E3ECFA] overflow-hidden flex flex-col">
            <div className="h-24 p-4 flex items-end justify-between" style={{ backgroundColor: (c.ruta?.color ?? "#C9D8F2") + "40" }}>
              <span className="px-3 py-1 rounded-full bg-white font-extrabold text-sm">
                {c.ruta?.edad_min} a {c.ruta?.edad_max} años
              </span>
              <span className="px-3 py-1 rounded-full bg-white font-extrabold text-sm">{c.tema}</span>
            </div>
            <div className="p-5 flex flex-col gap-2 flex-1">
              <p className="text-sm font-extrabold text-gris uppercase">Ruta {c.ruta?.nombre}</p>
              <h2 className="font-titulo text-2xl font-bold leading-tight">{c.titulo}</h2>
              <p className="text-gris leading-relaxed">{c.descripcion}</p>
              <p className="text-sm font-bold text-gris">
                {c.lecciones} lecciones · {c.horas} h · {c.nivel}
              </p>
              <Link href={`/cursos/${c.slug}`} className="mt-auto py-3 rounded-xl border-2 border-noche text-center font-extrabold">
                Ver curso
               </Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}