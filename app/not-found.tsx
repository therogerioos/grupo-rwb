import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center px-6 text-center">
      <div className="space-y-4 max-w-md">
        <h1 className="font-orbitron font-black text-7xl text-rwb-red animate-pulse">404</h1>
        <h2 className="font-orbitron font-bold text-xl text-white uppercase tracking-wider">Rota Extraviada</h2>
        <p className="text-zinc-400 text-sm leading-relaxed">
          O diretório de carga solicitado não foi localizado na planilha da frota ou está indisponível temporariamente.
        </p>
        <Link 
          href="/" 
          className="inline-block mt-4 px-6 py-3 bg-zinc-900 border border-zinc-800 hover:border-rwb-red text-zinc-300 hover:text-white rounded-xl text-xs font-bold uppercase tracking-widest transition duration-300 font-orbitron"
        >
          Voltar para a Garagem
        </Link>
      </div>
    </main>
  );
}