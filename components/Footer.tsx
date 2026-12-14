import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t-2 border-[#E3ECFA] mt-16">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-wrap justify-between gap-6 text-gris">
        <p className="font-titulo text-2xl font-extrabold text-noche">Despega</p>
        <div className="flex flex-wrap gap-5 underline">
          <Link href="/terminos">Términos y condiciones</Link>
          <Link href="/privacidad">Política de privacidad</Link>
          <Link href="/comunidad">Normas de la comunidad</Link>
        </div>
      </div>
    </footer>
  );
}