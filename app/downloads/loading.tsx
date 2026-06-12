import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTruckRampBox } from "@fortawesome/free-solid-svg-icons";

export default function DownloadsLoading() {
  return (
    <main className="relative z-10 max-w-xl mx-auto px-6 pt-36 pb-16 animate-in fade-in zoom-in-95 duration-300 antialiased">
      <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-8 shadow-2xl text-center space-y-6 backdrop-blur-xs flex flex-col items-center justify-center min-h-80">
        
        {/* Container do Círculo Giratório (Spinner Customizado) */}
        <div className="relative w-16 h-16 flex items-center justify-center">
          {/* Círculo de fundo apagado (Trilha) */}
          <div className="absolute inset-0 border-4 border-zinc-900 rounded-full" />
          
          {/* Círculo animado da frente (Preenchimento RWB Red) */}
          <div className="absolute inset-0 border-4 border-t-rwb-red border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin" />
          
          {/* Ícone central temático (Logística/Frota) */}
          <div className="text-zinc-600 animate-pulse flex items-center justify-center">
            <FontAwesomeIcon icon={faTruckRampBox} className="w-5 h-5 text-zinc-700" />
          </div>
        </div>

        {/* Textos de Feedback */}
        <div className="space-y-1.5">
          <h2 className="font-orbitron font-extrabold text-lg text-white uppercase tracking-wider">
            Conectando ao QG
          </h2>
          <p className="text-zinc-500 text-xs font-medium tracking-wide max-w-xs mx-auto">
            Sincronizando manifesto de carga e liberando pacotes de skins...
          </p>
        </div>

        {/* Detalhe estético de terminal/sistema */}
        <div className="bg-zinc-900/50 border border-zinc-850 px-3.5 py-1.5 rounded-md font-mono text-[10px] text-zinc-500 tracking-widest uppercase">
          status: autenticando servidor rwb
        </div>

      </div>
    </main>
  );
}