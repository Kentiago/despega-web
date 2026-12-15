import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";

type Props = { params: Promise<{ slug: string }> };

export default function CursoPage({ params }: Props) {
  return (
    <main className="max-w-4xl mx-auto px-6 py-10">
      <Suspense fallback={<p className="text-gris">Cargando curso…</p>}>
        <DetalleCurso params={params} />
      </Suspense>
    </main>
  );
}

async function DetalleCurso({ params }: Props) {
  const { slug } = await params;

  const { data: curso, error } = await supabase
    .from("cursos")
    .select("id, titulo, descripcion, tema, nivel, horas, rutas(nombre, edad_min, edad_max, color), lecciones(id, orden, titulo, duracion_min)")
    .eq("slug", slug)
    .order("orden", { referencedTable: "lecciones" })
    .maybeSingle();

  if (error) {
    return <p className="text-coral font-bold">Error: {error.message}</p>;
  }
  if (!curso) notFound();

  const ruta = Array.isArray(curso.rutas) ? curso.rutas[0] : curso.rutas;
  const minutos = curso.lecciones.reduce((total, l) => total + l.duracion_min, 0);

  return (
    <>
      <nav className="text-sm font-bold text-gris mb-4">
        <Link href="/cursos" className="underline">Cursos</Link> › {curso.titulo}
      </nav>

      <div className="rounded-3xl p-8 mb-8" style={{ backgroundColor: (ruta?.color ?? "#C9D8F2") + "33" }}>
        <p className="font-extrabold text-sm uppercase mb-2">
          Ruta {ruta?.nombre} · {ruta?.edad_min} a {ruta?.edad_max} años
        </p>
        <h1 className="font-titulo text-5xl font-extrabold leading-tight mb-3">{curso.titulo}</h1>
        <p className="text-lg text-gris mb-4">{curso.descripcion}</p>
        <p className="font-bold">
          {curso.lecciones.length} lecciones · {minutos} minutos de video · {curso.nivel}
        </p>
      </div>

      <h2 className="font-titulo text-3xl font-extrabold mb-4">Contenido del curso</h2>
      <ol className="flex flex-col gap-3">
        {curso.lecciones.map((l) => (
          <li key={l.id} className="bg-white rounded-2xl border-2 border-[#E3ECFA] p-4 flex items-center gap-4">
            <span className="w-10 h-10 rounded-xl bg-fondo flex items-center justify-center font-extrabold">{l.orden}</span>
            <span className="flex-1 font-bold">{l.titulo}</span>
            <span className="text-sm text-gris font-bold">{l.duracion_min} min</span>
          </li>
        ))}
      </ol>

      <Link href="/registro" className="inline-block mt-8 px-7 py-4 rounded-2xl bg-cielo text-white font-extrabold text-lg">
        Empezar este curso
      </Link>
    </>
  );
}