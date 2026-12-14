import Link from "next/link";
import Mascota from "./Mascota";

export default function Header() {
  return (
    <header className="bg-white border-b-2 border-[#E3ECFA]">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex flex-wrap items-center gap-6">
        <Link href="/" className="flex items-center gap-2">
          <Mascota size={44} />
          <span className="font-titulo text-3xl font-extrabold">Despega</span>
        </Link>
        <div className="flex flex-wrap gap-5 font-bold flex-1">
          <Link href="/cursos">Cursos</Link>
          <Link href="/#rutas">Rutas por edad</Link>
          <Link href="/familias">Para familias</Link>
          <Link href="/aula">Aula virtual</Link>
        </div>
        <Link href="/login" className="px-5 py-3 rounded-xl border-2 border-noche font-extrabold">
          Iniciar sesión
        </Link>
        <Link href="/registro" className="px-5 py-3 rounded-xl bg-cielo text-white font-extrabold">
          Empieza gratis
        </Link>
      </nav>
    </header>
  );
}