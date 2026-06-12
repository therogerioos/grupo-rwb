import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGavel, faUsers, faTruck, faMicrochip } from "@fortawesome/free-solid-svg-icons";

export function RegulamentoInterno() {
  const regras = [
    {
      icon: faGavel,
      titulo: "Conduta & Hierarquia",
      desc: "Respeito mútuo é inegociável. Siga a cadeia de comando durante comboios e eventos oficiais. Conflitos devem ser resolvidos via RH no Discord."
    },
    {
      icon: faUsers,
      titulo: "Participação Ativa",
      desc: "Exigimos uma quilometragem mínima mensal. Pilotos inativos por mais de 30 dias sem justificativa (LOA) serão movidos para a reserva."
    },
    {
      icon: faTruck,
      titulo: "Padrões de Simulação",
      desc: "Direção defensiva sempre. O uso da tag da empresa no TruckersMP é obrigatório. Danos excessivos ou direções perigosas geram advertência."
    },
    {
      icon: faMicrochip,
      titulo: "Identidade Visual",
      desc: "As pinturas oficiais (skins) são a nossa cara. É proibido alterar as cores hexadecimais padrão do Grupo RWB em eventos públicos."
    }
  ];

  return (
    <section className="border border-zinc-900 rounded-2xl p-8 md:p-12 space-y-10 antialiased">
      <div className="space-y-3">
        <h2 className="font-orbitron font-black text-3xl text-white uppercase tracking-tight">
          Regulamento <span className="text-rwb-green">Interno</span>
        </h2>
        <p className="text-zinc-500 text-sm max-w-2xl leading-relaxed">
          Este estatuto define as diretrizes de convivência e operação técnica de todos os integrantes do Grupo RWB. 
          A adesão ao grupo implica na aceitação automática destas cláusulas.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        {regras.map((regra, i) => (
          <div key={i} className="bg-zinc-900/30 border border-zinc-800/60 p-6 rounded-xl hover:border-rwb-green/30 transition-colors duration-300 group">
            <FontAwesomeIcon icon={regra.icon} className="text-zinc-600 group-hover:text-rwb-green transition-colors mb-4 text-xl" />
            <h3 className="text-white font-orbitron font-bold text-sm uppercase tracking-wider mb-2">{regra.titulo}</h3>
            <p className="text-zinc-400 text-xs leading-relaxed font-normal">{regra.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}