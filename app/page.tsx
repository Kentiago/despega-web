import Link from "next/link";
import Mascota from "@/components/Mascota";
import LineasLuz from "@/components/LineasLuz";

const pasos = [
  { n: "1", titulo: "Aprende", texto: "Videos de 3 a 5 minutos, lecturas ilustradas y glosario con palabras explicadas.", color: "bg-sol" },
  { n: "2", titulo: "Construye", texto: "Proyectos paso a paso con el kit: motores, hélices, sensores y circuitos.", color: "bg-[#7FE0C2]" },
  { n: "3", titulo: "Programa", texto: "Empieza con bloques visuales y pasa a Python y Arduino cuando estés listo.", color: "bg-[#BFD6FB]" },
  { n: "4", titulo: "Vuela", texto: "Practica en el simulador, supera retos y aprende las reglas de vuelo seguro.", color: "bg-[#FFB4A3]" },
];

const rutas = [
  {
    edad: "8 a 10 años", nombre: "Exploradores", borde: "border-sol", chip: "bg-[#FFE9A8]", boton: "bg-sol text-noche",
    texto: "¿Por qué vuela un dron? Aire, fuerzas y hélices con juegos, experimentos caseros y programación por bloques.",
    temas: ["Física del vuelo jugando", "Primeros circuitos seguros", "Bloques: mueve tu dron virtual"],
  },
  {
    edad: "11 a 13 años", nombre: "Constructores", borde: "border-menta", chip: "bg-[#C9F3E5]", boton: "bg-menta text-[#0B2A22]",
    texto: "Arma tu micro dron: motores, baterías, sensores y tu primer código en Arduino.",
    temas: ["Electrónica básica y soldadura guiada", "Sensores: giroscopio y acelerómetro", "Control remoto con ESP32"],
  },
  {
    edad: "14 a 16 años", nombre: "Ingenieros", borde: "border-cielo", chip: "bg-[#D6E5FD]", boton: "bg-cielo text-white",
    texto: "Controladoras de vuelo, PID, diseño 3D de la estructura y proyectos con propósito.",
    temas: ["Estabilización y control PID", "Diseño e impresión 3D", "Proyecto final con impacto social"],
  },
];

const seguridad = [
  { titulo: "Cuenta creada por un adulto", texto: "Los menores de 14 entran con autorización de su madre, padre o acudiente." },
  { titulo: "Comunidad moderada", texto: "Foros revisados por tutores, sin mensajes privados entre estudiantes." },
  { titulo: "Tiempo de pantalla", texto: "Límites diarios y pausas activas recomendadas." },
  { titulo: "Privacidad de datos", texto: "Tratamiento de datos de menores conforme a la Ley 1581 de 2012." },
];

const planes = [
  { nombre: "Gratis", precio: "$0", unidad: "", destacado: false, boton: "Crear cuenta",
    items: ["Primer módulo de cada ruta", "Simulador básico", "Insignias y racha"] },
  { nombre: "Familia", precio: "[TU PRECIO]", unidad: "al mes", destacado: true, boton: "Elegir Familia",
    items: ["Todas las rutas, hasta 3 hijos", "Simulador completo y proyectos", "Certificados descargables", "Panel y reporte semanal"] },
  { nombre: "Colegios", precio: "[TU PRECIO]", unidad: "por estudiante", destacado: false, boton: "Hablar con ventas",
    items: ["Aula virtual con grupos", "Tareas y evaluaciones", "Calificaciones exportables", "Guías para el docente"] },
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="fondo-espacial">
        <LineasLuz />
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 flex flex-wrap gap-12 items-center">
          <div className="flex-[1_1_480px]">
            <p className="inline-block mb-4 px-4 py-1 rounded-full bg-white/10 border border-cyan-300/60 text-cyan-200 font-extrabold text-sm">
              Para jóvenes de 8 a 16 años
            </p>
            <h1 className="font-titulo text-5xl md:text-6xl font-extrabold leading-tight mb-5 text-white texto-brillo">
              Aprende a crear, programar y volar tu propio dron
            </h1>
            <p className="text-xl text-[#C7D7FF] mb-7 leading-relaxed">
              Cursos por edades con videos cortos, retos, proyectos reales y un simulador de vuelo.
              Al final de cada ruta recibes un certificado.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/registro" className="boton-neon px-7 py-4 rounded-2xl font-extrabold text-lg">
                Empieza gratis
              </Link>
              <Link href="/cursos" className="px-7 py-4 rounded-2xl border-2 border-white/40 text-white font-extrabold text-lg hover:bg-white/10">
                Ver cursos
              </Link>
            </div>
            <ul className="flex flex-wrap gap-5 mt-7 font-bold text-sm text-[#C7D7FF]">
              <li>✓ Contenido revisado por docentes</li>
              <li>✓ Autorización de padres</li>
              <li>✓ Sin anuncios</li>
            </ul>
          </div>

          <div className="flex-[1_1_380px] tarjeta-neon p-10 flex flex-col items-center gap-6 text-white">
            <div className="flotar">
              <Mascota size={240} />
            </div>
            <div className="bg-white/10 border border-white/20 rounded-2xl p-5 w-full">
              <p className="text-sm font-extrabold text-cyan-300">MISIÓN 3 · CONSTRUCTORES</p>
              <p className="font-titulo text-2xl font-bold mb-3">Tu primer despegue estable</p>
              <div className="h-3 rounded-full bg-white/15">
                <div className="h-3 w-[65%] rounded-full bg-linear-to-r from-cyan-300 to-violet-400 shadow-[0_0_12px_#67E8F9]" />
              </div>
              <p className="mt-2 text-sm text-[#C7D7FF]">Lección 6 de 9 · 120 XP para el siguiente nivel</p>
            </div>
            <p className="font-bold">Hola, soy Zumbi. ¡Te acompaño en cada misión!</p>
          </div>
        </div>
      </section>

      {/* Así se aprende */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-titulo text-4xl font-extrabold mb-2">Así se aprende en Despega</h2>
          <p className="text-lg text-gris mb-8">Cada lección mezcla teoría corta con práctica. Nada de clases eternas.</p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pasos.map((p) => (
              <div key={p.n} className="bg-fondo rounded-3xl p-6">
                <p className={`${p.color} w-12 h-12 rounded-xl flex items-center justify-center font-extrabold text-xl mb-3`}>{p.n}</p>
                <h3 className="font-titulo text-2xl font-bold mb-2">{p.titulo}</h3>
                <p className="text-gris leading-relaxed">{p.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rutas por edad */}
      <section id="rutas" className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="font-titulo text-4xl font-extrabold mb-2">Una ruta para cada edad</h2>
        <p className="text-lg text-gris mb-8">El contenido, el lenguaje y los retos se adaptan a cada etapa.</p>
        <div className="grid gap-6 md:grid-cols-3">
          {rutas.map((r) => (
            <div key={r.nombre} className={`bg-white border-[3px] ${r.borde} rounded-3xl p-7 flex flex-col gap-3`}>
              <p className={`${r.chip} self-start px-3 py-1 rounded-full font-extrabold`}>{r.edad}</p>
              <h3 className="font-titulo text-3xl font-extrabold">{r.nombre}</h3>
              <p className="text-gris leading-relaxed">{r.texto}</p>
              <ul className="list-disc pl-5 leading-loose">
                {r.temas.map((t) => <li key={t}>{t}</li>)}
              </ul>
              <Link href="/cursos" className={`${r.boton} mt-auto py-3 rounded-2xl text-center font-extrabold`}>
                Ver ruta {r.nombre}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Seguridad */}
      <section className="bg-noche text-white py-16 px-6">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-10">
          <div className="flex-[1_1_360px]">
            <h2 className="font-titulo text-4xl font-extrabold mb-3">Seguro para niños, claro para las familias</h2>
            <p className="text-lg text-[#D6E0F2] mb-6 leading-relaxed">
              Las familias y los docentes ven el progreso, deciden qué se permite y reciben un resumen cada semana.
            </p>
            <Link href="/familias" className="inline-block px-6 py-3 rounded-2xl bg-sol text-noche font-extrabold">
              Conoce el panel de familias
            </Link>
          </div>
          <div className="flex-[1_1_500px] grid gap-4 sm:grid-cols-2">
            {seguridad.map((s) => (
              <div key={s.titulo} className="bg-[#22325A] rounded-2xl p-5">
                <h3 className="font-titulo text-xl font-bold mb-1">{s.titulo}</h3>
                <p className="text-[#D6E0F2] leading-relaxed">{s.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Planes */}
      <section id="planes" className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="font-titulo text-4xl font-extrabold mb-2">Planes</h2>
        <p className="text-lg text-gris mb-8">Empieza gratis y elige un plan cuando quieras seguir avanzando.</p>
        <div className="grid gap-6 md:grid-cols-3">
          {planes.map((p) => (
            <div key={p.nombre}
              className={`bg-white rounded-3xl p-7 flex flex-col gap-3 ${p.destacado ? "border-[3px] border-cielo" : "border-2 border-[#E3ECFA]"}`}>
              {p.destacado && <p className="self-start px-3 py-1 rounded-full bg-[#D6E5FD] font-extrabold text-sm">Más elegido</p>}
              <h3 className="font-titulo text-2xl font-bold">{p.nombre}</h3>
              <p className="font-titulo text-4xl font-extrabold">{p.precio}</p>
              {p.unidad && <p className="font-bold text-gris -mt-2">{p.unidad}</p>}
              <ul className="list-disc pl-5 leading-loose">
                {p.items.map((i) => <li key={i}>{i}</li>)}
              </ul>
              <Link href="/registro"
                className={`mt-auto py-3 rounded-2xl text-center font-extrabold ${p.destacado ? "bg-cielo text-white" : "border-2 border-noche"}`}>
                {p.boton}
              </Link>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}