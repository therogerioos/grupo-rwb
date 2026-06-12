import { getEmpresas, getLooks } from '@/lib/api';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBus, faTruckMoving, faCircleNodes, faCameraRetro, faImage } from '@fortawesome/free-solid-svg-icons';

interface PaginaProps {
  params: Promise<{ id: string }>;
}

export default async function PaginaDaEmpresa({ params }: PaginaProps) {
  const { id: empresaId } = await params;

  const [todasEmpresas, todosLooks] = await Promise.all([
    getEmpresas(),
    getLooks()
  ]);

  const empresaData = todasEmpresas.find(emp => emp.id === empresaId);

  if (!empresaData) {
    notFound();
  }

  const empresasOnibus = todasEmpresas.filter(emp => 
    emp.tipo?.toLowerCase().includes('ônibus') || emp.tipo?.toLowerCase().includes('passageiro')
  );
  
  const empresasCargas = todasEmpresas.filter(emp => 
    emp.tipo?.toLowerCase().includes('carga') || emp.tipo?.toLowerCase().includes('logística')
  );

  const imagensGaleria = todosLooks
    .filter(look => empresaData.imageIds.includes(look.id))
    .map(look => ({
      id: look.id,
      url: look.link,
      alt: look.alt
    }));

  const paragrafos = empresaData.sobre ? empresaData.sobre.split('|') : [];

  return (
    <main className="relative z-10 max-w-7xl mx-auto px-6 pt-36 pb-16 grid lg:grid-cols-12 gap-8 lg:gap-10 items-start antialiased">
      
      {/* ================= BARRA LATERAL (SIDEBAR DE NAVEGAÇÃO) ================= */}
      <aside className="lg:col-span-3 bg-zinc-900/40 backdrop-blur-md border border-zinc-800 rounded-xl p-5 space-y-6 sticky top-28">
        
        {/* Divisão de Ônibus */}
        <div className="space-y-3">
          <h3 className="font-orbitron font-medium text-[11px] text-rwb-green/90 uppercase tracking-widest flex items-center gap-2 px-1">
            <FontAwesomeIcon icon={faBus} className="w-3.5 h-3.5" /> 
            <span>Divisão de Ônibus</span>
          </h3>
          <div className="flex flex-col gap-1.5">
            {empresasOnibus.map((emp) => {
              const estaAtivo = emp.id === empresaId;
              return (
                <Link
                  key={emp.id}
                  href={`/empresas/${emp.id}`}
                  className={`px-3.5 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 text-left block border ${
                    estaAtivo
                      ? 'bg-rwb-green/5 border-rwb-green/40 text-rwb-green font-semibold shadow-sm shadow-rwb-green/5'
                      : 'bg-transparent border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/50'
                  }`}
                >
                  {emp.nome}
                </Link>
              );
            })}
            {empresasOnibus.length === 0 && (
              <p className="text-xs text-zinc-600 italic pl-1">Nenhuma empresa mapeada</p>
            )}
          </div>
        </div>

        <div className="h-px bg-zinc-900 mx-1" />

        {/* Divisão de Cargas */}
        <div className="space-y-3">
          <h3 className="font-orbitron font-medium text-[11px] text-rwb-red/90 uppercase tracking-widest flex items-center gap-2 px-1">
            <FontAwesomeIcon icon={faTruckMoving} className="w-3.5 h-3.5" /> 
            <span>Divisão de Cargas</span>
          </h3>
          <div className="flex flex-col gap-1.5">
            {empresasCargas.map((emp) => {
              const estaAtivo = emp.id === empresaId;
              return (
                <Link
                  key={emp.id}
                  href={`/empresas/${emp.id}`}
                  className={`px-3.5 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 text-left block border ${
                    estaAtivo
                      ? 'bg-rwb-red/5 border-rwb-red/40 text-rwb-red font-semibold shadow-sm shadow-rwb-red/5'
                      : 'bg-transparent border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/50'
                  }`}
                >
                  {emp.nome}
                </Link>
              );
            })}
            {empresasCargas.length === 0 && (
              <p className="text-xs text-zinc-600 italic pl-1">Nenhuma empresa mapeada</p>
            )}
          </div>
        </div>
      </aside>

      {/* ================= CONTEÚDO PRINCIPAL DA EMPRESA ================= */}
      <section className="lg:col-span-9 space-y-10 w-full">
        
        {/* Bloco Institucional / Info Principal */}
        <div className="bg-zinc-950/20 border border-zinc-800 rounded-xl p-6 md:p-10 relative overflow-hidden flex flex-col md:flex-row gap-8 items-center md:items-start justify-between">
          
          <div className="space-y-5 flex-1 order-2 md:order-1 w-full">
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-0.5 bg-zinc-900 border border-zinc-800 rounded text-[10px] font-mono text-zinc-400 uppercase tracking-wider">
                {empresaData.tipo}
              </span>
              <span className="text-[11px] text-rwb-green font-mono font-medium flex items-center gap-1.5">
                <FontAwesomeIcon icon={faCircleNodes} className="w-3.5 h-3.5 opacity-90" /> 
                <span>Integrante RWB</span>
              </span>
            </div>
        
            <h1 className="font-orbitron font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-none">
              {empresaData.nome}
            </h1>
        
            <div className="space-y-4 text-zinc-400 text-sm md:text-base leading-relaxed max-w-2xl font-normal">
              {paragrafos.map((paragrafo, index) => {
                const itemLimpo = paragrafo.trim();
                if (!itemLimpo) return null;
                return <p key={index}>{itemLimpo}</p>;
              })}
            </div>
          </div>

          {/* Wrapper Otimizado do Escudo/Logo da Empresa */}
          <div className="flex justify-center order-1 md:order-2 shrink-0 w-full md:w-auto">
            <div className="w-40 h-40 bg-zinc-950/60 border border-zinc-800 rounded-xl flex flex-col items-center justify-center p-4 text-center relative group hover:border-rwb-blue/40 transition duration-300 overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-b from-rwb-blue/5 to-transparent pointer-events-none" />
              {empresaData.logo ? (
                <div className="relative w-full h-full">
                  <Image
                    src={empresaData.logo}
                    alt={`Logo ${empresaData.nome}`}
                    fill
                    className="object-contain p-1 filter brightness-95 group-hover:brightness-100 transition-all duration-300"
                    priority
                  />
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center text-zinc-700">
                  <span className="font-orbitron font-black text-lg tracking-widest block text-zinc-600">LOGO</span>
                  <span className="text-[9px] uppercase tracking-widest text-zinc-500 mt-1 block font-mono">Selo RWB</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ================= ÁLBUM / GALERIA TÉCNICA ================= */}
        <div className="space-y-5 bg-zinc-950/10 border border-zinc-800/60 rounded-xl p-6 md:p-8">
          <div className="border-b border-zinc-800 pb-4">
            <h3 className="font-orbitron font-bold text-base md:text-lg text-white uppercase tracking-wider flex items-center gap-2.5">
              <FontAwesomeIcon icon={faCameraRetro} className="w-4 h-4 text-rwb-blue/90" />
              <span>Álbum da Frota <span className="text-xs font-mono font-normal lowercase text-zinc-500">(visualizações técnicas)</span></span>
            </h3>
            <p className="text-xs text-zinc-500 mt-1">Imagens em alta fidelidade coletadas durante operações oficiais e comboios integrados no simulador.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[0, 1, 2].map((idx) => {
              const foto = imagensGaleria[idx];
              const legendas = ["Perspectiva Frontal", "Perfil / Implemento", "Detalhes de Carga"];

              return (
                <div 
                  key={idx} 
                  className="bg-zinc-950/40 border border-zinc-800 rounded-lg overflow-hidden group hover:border-zinc-700 transition-all duration-300 flex flex-col"
                >
                  <div className="aspect-video bg-zinc-950 overflow-hidden relative w-full">
                    {foto?.url ? (
                      <Image
                        src={foto.url}
                        alt={foto.alt || legendas[idx]}
                        fill
                        sizes="(max-width: 640px) 100vw, 30vw"
                        className="object-cover group-hover:scale-103 transition-transform duration-500 ease-out"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-950 text-zinc-700 space-y-1">
                        <FontAwesomeIcon icon={faImage} className="w-5 h-5 text-zinc-800" />
                        <span className="text-[9px] uppercase font-mono tracking-wider">Aguardando Mídia</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-linear-to-t from-zinc-950/80 via-zinc-950/10 to-transparent pointer-events-none" />
                  </div>
                  
                  {/* Legenda Textual Externa Limpa */}
                  <div className="p-3 bg-zinc-950/20 border-t border-zinc-900 flex justify-between items-center">
                    <span className="text-[10px] font-mono uppercase text-zinc-400 tracking-wider">
                      {foto?.alt || legendas[idx]}
                    </span>
                    <span className="text-[9px] font-mono text-zinc-600">0{idx + 1}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}