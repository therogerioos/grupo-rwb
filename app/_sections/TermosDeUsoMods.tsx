import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShieldHalved, faBan, faFileContract } from "@fortawesome/free-solid-svg-icons";

export function TermosDeUsoMods() {
  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
      <div className="bg-rwb-red/10 border-b border-rwb-red/20 p-6">
        <h2 className="font-orbitron font-extrabold text-xl text-white flex items-center gap-3">
          <FontAwesomeIcon icon={faShieldHalved} className="text-rwb-red text-sm" />
          LICENÇA DE USO DE SOFTWARE E MODS
        </h2>
      </div>
      
      <div className="p-8 space-y-8">
        <div className="space-y-4">
          <h3 className="text-zinc-200 font-bold text-sm uppercase tracking-widest flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-rwb-red rounded-full" />
            Propriedade Intelectual
          </h3>
          <p className="text-zinc-400 text-xs leading-relaxed font-mono">
            Todo o conteúdo disponibilizado (skins, modelos 3D, sons e scripts) é de propriedade exclusiva da THEROGERIOOS. 
            O download concede uma licença de uso individual, pessoal e intransferível.
          </p>
        </div>

        <div className="bg-zinc-900/40 border border-zinc-800 p-6 rounded-xl space-y-4">
          <h4 className="text-rwb-red font-orbitron font-bold text-xs uppercase tracking-wider flex items-center gap-2">
            <FontAwesomeIcon icon={faBan} /> ATIVIDADES PROIBIDAS
          </h4>
          <ul className="grid md:grid-cols-2 gap-x-8 gap-y-3 text-zinc-500 text-[11px] font-medium uppercase">
            <li>• Redistribuição em sites de terceiros</li>
            <li>• Engenharia reversa de arquivos .scs</li>
            <li>• Venda ou comercialização de ativos</li>
            <li>• Remoção de créditos de autoria</li>
            <li>• Uso em outras VTCs sem autorização</li>
            <li>• Alteração de hashes de segurança</li>
          </ul>
        </div>

        <div className="flex items-start gap-4 p-4 bg-zinc-900/20 border border-zinc-800/40 rounded-lg">
          <FontAwesomeIcon icon={faFileContract} className="text-zinc-600 mt-1" />
          <p className="text-[10px] text-zinc-500 leading-relaxed italic">
            O Grupo RWB não se responsabiliza por conflitos de mods de terceiros ou danos a perfis de savegame decorrentes do uso inadequado de nossos pacotes técnicos. Use sempre em versões de jogo compatíveis.
          </p>
        </div>
      </div>
    </div>
  );
}