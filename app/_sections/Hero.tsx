import { getLooks } from '@/lib/api';
import { HeroCarousel } from './HeroCarousel';
import Link from 'next/link';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLayerGroup, faUnlockAlt } from '@fortawesome/free-solid-svg-icons';

export async function Hero() {
    const looks = await getLooks();

    const looksParaOCarrossel = looks.map((item) => ({
        id: item.id,
        imageUrl: item.link,
        title: item.alt
    }));

    return (
        <section className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center px-6 py-24 md:py-32 max-w-7xl mx-auto antialiased">
            {/* Bloco de Conteúdo */}
            <div className="lg:col-span-7 space-y-6 text-left">
                
                {/* Badge Minimalista Otimizado */}
                <span className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 text-rwb-green text-[11px] font-semibold rounded-full uppercase tracking-widest">
                    <FontAwesomeIcon icon={faLayerGroup} className="w-3.5 h-3.5" />
                    <span>10 Corporações Unidas</span>
                </span>
                
                {/* Título Principal com Ritmo Fluido */}
                <h1 className="font-orbitron font-black text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.1] tracking-tight">
                    Frotas integradas de <span className="bg-linear-to-l from-rwb-red via-amber-500 to-rwb-green bg-clip-text text-transparent">Carga</span> e<span className="bg-linear-to-l from-rwb-red via-amber-500 to-rwb-green bg-clip-text text-transparent"> Passageiros</span>
                </h1>
                
                {/* Descrição com ajuste de leitura */}
                <p className="text-zinc-400 text-base md:text-lg leading-relaxed max-w-xl font-normal">
                    O <strong className="font-semibold text-zinc-200">Grupo RWB</strong> é um ecossistema completo de modding e simulação técnica para ETS2. Reunimos marcas tradicionais de transporte rodoviário e gigantes da logística sob o mesmo teto.
                </p>
                
                {/* Ações / CTAs Calibrados */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    {/* Botão Primário (Foco Total) */}
                    <Link 
                        href="/downloads" 
                        className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-rwb-red hover:bg-rwb-red/90 text-white font-semibold rounded-xl text-sm transition-all duration-200 shadow-md shadow-rwb-red/10 hover:shadow-rwb-red/20 active:scale-[0.98]"
                    >
                        <FontAwesomeIcon icon={faUnlockAlt} className="w-4 h-4" />
                        <span>Baixar Skins Oficiais</span>
                    </Link>
                    
                    {/* Botão Secundário (Apoio Visual) */}
                    <Link 
                        href="/empresas/rosvia" 
                        className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-zinc-200 hover:text-white font-semibold rounded-xl text-sm transition-all duration-200 active:scale-[0.98]"
                    >
                        <span>Explorar Empresas</span>
                    </Link>
                </div>
            </div>

            {/* Bloco do Carrossel */}
            <div className="lg:col-span-5 w-full">
                <HeroCarousel looks={looksParaOCarrossel} />
            </div>
        </section>
    );
}