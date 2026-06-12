import Link from 'next/link';
import Image from 'next/image';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLayerGroup } from '@fortawesome/free-solid-svg-icons';

interface EmpresaVitrine {
  id: string;
  nome: string;
  tipo: string;
  logo: string;
}

interface SecaoEmpresasProps {
  empresas: EmpresaVitrine[];
}

export function SecaoEmpresas({ empresas }: SecaoEmpresasProps) {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto space-y-16 antialiased">
      
      {/* Cabeçalho da Seção com Ritmo Calibrado */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <h2 className="font-orbitron font-black text-3xl sm:text-4xl text-white uppercase tracking-tight">
          Nossas Empresas
        </h2>
        <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
          Selecione uma das empresas para conhecer as origens, frotas e o propósito de cada marca que compõe o Grupo RWB.
        </p>
      </div>

      {/* Grid Dinâmica de Logos Otimizada */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 justify-center">
        {empresas.map((empresa) => (
          <Link
            key={empresa.id}
            href={`/empresas/${empresa.id}`}
            className="group relative bg-zinc-950/20 hover:bg-zinc-950/50 border border-zinc-800 hover:border-rwb-blue/50 rounded-xl p-5 flex flex-col items-center justify-between text-center transition-all duration-300 aspect-square shadow-xs hover:shadow-md hover:shadow-rwb-blue/5 overflow-hidden"
          >
            {/* Efeito de Gradiente Interno Suave no Hover */}
            <div className="absolute inset-0 bg-linear-to-b from-rwb-blue/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

            {/* Topo do Card: Micro-badge fixo para dar ritmo */}
            <div className="w-full flex justify-center z-10">
              <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-zinc-900/60 text-zinc-500 border border-zinc-800/60 group-hover:text-zinc-300 group-hover:border-zinc-700/50 transition-colors duration-200">
                {empresa.tipo || 'Operação'}
              </span>
            </div>

            {/* Centro do Card: Logo ou Fallback */}
            <div className="w-full flex-1 flex items-center justify-center my-2 z-10">
              {empresa.logo ? (
                <div className="relative w-full h-full max-h-21.25 transition-transform duration-300 ease-out group-hover:scale-104">
                  <Image
                    src={empresa.logo}
                    alt={`Logo da empresa ${empresa.nome}`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    className="object-contain filter brightness-95 group-hover:brightness-100 transition-all duration-300"
                  />
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center space-y-2 text-zinc-600 group-hover:text-zinc-400 transition-colors duration-300">
                  <FontAwesomeIcon icon={faLayerGroup} className="w-6 h-6 text-zinc-700 group-hover:text-rwb-green/80 transition-colors duration-300" />
                  <span className="font-orbitron font-semibold text-xs tracking-wide uppercase">
                    {empresa.nome}
                  </span>
                </div>
              )}
            </div>

            {/* Base do Card: Nome da empresa (Exibido apenas na interação com a logo ativa) */}
            {empresa.logo && (
              <div className="w-full opacity-40 group-hover:opacity-100 transform translate-y-1 group-hover:translate-y-0 transition-all duration-300 z-10">
                <span className="font-orbitron font-bold text-[10px] tracking-widest uppercase text-zinc-400 group-hover:text-white">
                  {empresa.nome}
                </span>
              </div>
            )}
          </Link>
        ))}
      </div>
    </section>
  );
}