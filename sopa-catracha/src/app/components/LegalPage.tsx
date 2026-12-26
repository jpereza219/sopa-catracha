import Image from "next/image";
import Link from "next/link";

// Plantilla compartida para las páginas legales (privacidad, términos)
export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#f5f0e8] text-gray-900 font-sans">
      <nav className="bg-[#0d1e4a] text-white px-6 py-3 shadow-md">
        <Link href="/" className="inline-flex items-center gap-3">
          <span className="w-10 h-10 rounded-full overflow-hidden bg-white flex items-center justify-center">
            <Image src="/logo-sopa.jpg" alt="Sopa Catracha logo" width={40} height={40} loading="eager" className="w-full h-full object-cover" />
          </span>
          <span>
            <span className="block font-bold text-amber-400 text-sm leading-tight">SOPA CATRACHA</span>
            <span className="block text-[10px] text-gray-300 leading-tight">HONDURAS EN PALABRAS</span>
          </span>
        </Link>
      </nav>

      <main className="max-w-3xl mx-auto px-6 py-12">
        <Link href="/" className="text-sm text-[#0d1e4a] hover:text-amber-600 transition">← Volver al inicio</Link>
        <h1 className="text-3xl font-bold text-[#0d1e4a] mt-6 mb-2">{title}</h1>
        <p className="text-sm text-gray-500 mb-10">Última actualización: {updated}</p>
        <div className="space-y-6 text-gray-700 leading-relaxed [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-[#0d1e4a] [&_h2]:mb-2 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1 [&_a]:text-[#0d1e4a] [&_a]:underline">
          {children}
        </div>
      </main>

      <footer className="bg-[#0d1e4a] text-xs text-gray-400 px-6 py-6">
        <div className="max-w-3xl mx-auto flex flex-col md:flex-row justify-between gap-2">
          <span>© 2026 Juan José. Todos los derechos reservados.</span>
          <div className="flex gap-4">
            <Link href="/privacidad" className="hover:text-gray-200">Política de privacidad</Link>
            <Link href="/terminos" className="hover:text-gray-200">Términos y condiciones</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
