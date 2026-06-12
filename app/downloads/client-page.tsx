'use client';

import { useActionState, useState, startTransition } from 'react';
import { verificarAcessoFrota, resetarTentativasAdmin } from './actions';
import Image from 'next/image';
import DownloadsLoading from './loading';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faTriangleExclamation, 
  faUserGear, 
  faCircleCheck, 
  faBoxOpen, 
  faSpinner, 
  faDownload, 
  faFolderPlus, 
  faIdBadge, 
  faLock, 
  faKey 
} from '@fortawesome/free-solid-svg-icons';

interface DownloadItem {
  id: string;
  descricao: string;
  nomeArquivo: string;
  tipo: string;
  imagem: string;
  linkDownload: string;
  permission: string;
}

interface ClientDownloadsPageProps {
  listaDeArquivos: DownloadItem[];
}

export function ClientDownloadsPage({ listaDeArquivos }: ClientDownloadsPageProps) {
  const [state, formAction, isPending] = useActionState(verificarAcessoFrota, {
    success: false,
    error: null,
    message: '',
    nomePiloto: ''
  });

  const [isLoggedOut, setIsLoggedOut] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [idEmDownload, setIdEmDownload] = useState<string | null>(null);

  const handleDownloadSeguro = async (id: string, nomeArquivo: string) => {
    setIdEmDownload(id);
    setIsLoading(true);
    try {
      const resposta = await fetch(`/api/baixar-pack?id=${id}`);
      if (!resposta.ok) throw new Error('Falha ao processar o arquivo');

      const blob = await resposta.blob();
      const url = window.URL.createObjectURL(blob);
      const linkTemporario = document.createElement('a');
      linkTemporario.href = url;
      linkTemporario.download = nomeArquivo;
      
      document.body.appendChild(linkTemporario);
      linkTemporario.click();
      
      document.body.removeChild(linkTemporario);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Erro ao baixar arquivo:", error);
      alert("Houve um erro ao tentar baixar este arquivo.");
    } finally {
      setIdEmDownload(null);
      setIsLoading(false);
    }
  };

  const estaBloqueado = state.error === "LOCKED";
  const estaAutorizado = state.success && !isLoggedOut;
  const usuarioLogado = state.usuarioLogin || "";

  const arquivosFiltrados = listaDeArquivos.filter((arquivo) => {
    const perm = arquivo.permission?.trim().toLowerCase();
    return perm === 'todos' || perm === usuarioLogado.trim().toLowerCase();
  });

  if (isLoading) return <DownloadsLoading />;

  // ================= VIEW 1: ACESSO BLOQUEADO =================
  if (estaBloqueado) {
    return (
      <main className="relative z-10 max-w-xl mx-auto px-6 pt-36 pb-16 animate-in fade-in zoom-in-95 duration-300">
        <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-8 shadow-2xl text-center space-y-6">
          <div className="w-14 h-14 bg-rwb-red/10 text-rwb-red border border-rwb-red/20 rounded-full flex items-center justify-center mx-auto text-xl">
            <FontAwesomeIcon icon={faTriangleExclamation} />
          </div>
          <div className="space-y-1">
            <h1 className="font-orbitron font-black text-xl text-white uppercase tracking-wider">Acesso Trancado</h1>
            <p className="text-zinc-400 text-xs font-mono">Status: Carga retida por segurança</p>
          </div>
          <p className="text-zinc-400 text-sm leading-relaxed px-2">
            O sistema identificou <span className="text-rwb-red font-semibold">5 erros consecutivos de senha</span>. Para evitar vazamentos de ferramentas da frota, este terminal foi isolado.
          </p>
          <div className="bg-zinc-900/50 border border-zinc-850 p-4 rounded-xl text-left space-y-1.5">
            <h4 className="text-xs uppercase tracking-wider font-bold text-rwb-green flex items-center gap-2">
              <FontAwesomeIcon icon={faUserGear} className="w-3.5 h-3.5" /> Instrução de Desbloqueio:
            </h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Abra um chamado com o <strong className="text-zinc-200">Administrador do Grupo RWB</strong> via Discord para checar suas credenciais e reaver o token de acesso.
            </p>
          </div>
          <button onClick={async () => { await resetarTentativasAdmin(); window.location.reload(); }} className="w-full py-3 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-zinc-400 hover:text-white rounded-xl text-[11px] font-semibold uppercase tracking-widest transition duration-200">
            Resetar Painel (Modo Teste)
          </button>
        </div>
      </main>
    );
  }

  // ================= VIEW 2: GALPÃO DE DOWNLOADS LIBERADO =================
  if (estaAutorizado) {
    return (
      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-36 pb-16 animate-in fade-in slide-in-from-bottom-4 duration-500">
        {/* Painel Superior de Boas-Vindas */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-zinc-800 pb-6 mb-10">
          <div className="space-y-1">
            <span className="text-rwb-green font-mono text-[10px] tracking-widest uppercase flex items-center gap-2 font-semibold">
              <FontAwesomeIcon icon={faCircleCheck} className="w-3.5 h-3.5" /> Central de Modding Autenticada
            </span>
            <h1 className="font-orbitron font-black text-2xl sm:text-3xl text-white">
              Bem-vindo ao QG, <span className="text-rwb-green">{state.nomePiloto || 'Piloto'}</span>
            </h1>
          </div>
          <button onClick={() => setIsLoggedOut(true)} className="px-4 py-2.5 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-zinc-300 hover:text-white font-medium rounded-lg text-xs transition duration-200 uppercase tracking-wider font-orbitron">
            Encerrar Sessão
          </button>
        </div>

        {/* Grid de Modificações */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {arquivosFiltrados.map((arquivo) => (
            <div key={arquivo.id} className="bg-zinc-950/40 border border-zinc-800 rounded-xl overflow-hidden flex flex-col justify-between h-full group hover:border-zinc-700 transition duration-300">
              
              {/* Box de Mídia com Banner Limpo */}
              <div className="h-44 bg-zinc-950 relative overflow-hidden shrink-0">
                {arquivo.imagem ? (
                  <Image src={arquivo.imagem} alt={arquivo.descricao} fill className="object-cover filter brightness-90 group-hover:brightness-100 group-hover:scale-102 transition-all duration-500 ease-out" sizes="(max-width: 768px) 100vw, 33vw" priority />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-zinc-700 bg-zinc-950 space-y-1.5">
                    <FontAwesomeIcon icon={faBoxOpen} className="text-2xl" />
                    <span className="text-[10px] uppercase font-mono tracking-wider">Aguardando Render</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-linear-to-t from-zinc-950 via-zinc-950/10 to-transparent" />
                <span className="absolute top-3 left-3 bg-zinc-900/90 backdrop-blur-md border border-zinc-800 text-zinc-300 text-[9px] font-mono uppercase px-2 py-0.5 rounded tracking-wider z-10">
                  {arquivo.tipo || 'SCS PACK'}
                </span>
              </div>

              {/* Corpo de Informações com Layout Seguro */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4 bg-zinc-950/20">
                <div className="space-y-3">
                  <h3 className="font-orbitron font-bold text-base text-white tracking-wide">{arquivo.descricao}</h3>
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase tracking-wider font-mono text-zinc-500 block">Identificador Interno:</span>
                    <code className="block bg-zinc-950 text-[11px] text-rwb-green font-mono p-2.5 rounded-lg border border-zinc-850 select-all tracking-wide break-all">
                      {arquivo.nomeArquivo}
                    </code>
                  </div>
                </div>

                <button 
                  onClick={() => handleDownloadSeguro(arquivo.id, arquivo.nomeArquivo)}
                  disabled={idEmDownload !== null}
                  className={`w-full py-3.5 text-white font-bold text-center rounded-xl transition duration-200 uppercase tracking-wider font-orbitron text-xs flex items-center justify-center gap-2.5 shadow-md active:scale-[0.99] ${
                    idEmDownload === arquivo.id 
                      ? 'bg-amber-600 cursor-wait' 
                      : 'bg-rwb-green hover:bg-emerald-700 disabled:opacity-40'
                  }`}
                >
                  {idEmDownload === arquivo.id ? (
                    <>
                      <FontAwesomeIcon icon={faSpinner} className="animate-spin text-sm" /> 
                      <span>Acoplando Carga...</span>
                    </>
                  ) : (
                    <>
                      <FontAwesomeIcon icon={faDownload} className="text-xs" /> 
                      <span>Liberar Download</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Caixa de Ajuda Técnica */}
        <div className="mt-12 bg-zinc-950 border border-zinc-800 p-4 rounded-xl max-w-md mx-auto text-center space-y-2">
          <h4 className="text-xs uppercase tracking-wider font-bold text-zinc-400 flex items-center justify-center gap-1.5">
            <FontAwesomeIcon icon={faFolderPlus} className="text-rwb-red" />
            <span>Diretório Padrão de Instalação:</span>
          </h4>
          <code className="inline-block bg-zinc-900 text-[11px] text-zinc-300 font-mono px-3 py-1.5 rounded border border-zinc-800 select-all">
            Documentos\Euro Truck Simulator 2\mod
          </code>
        </div>
      </main>
    );
  }

  // ================= VIEW 3: TELA DE LOGIN (PADRÃO) =================
  return (
    <main className="relative z-10 max-w-md mx-auto px-6 pt-36 pb-16 animate-in fade-in zoom-in-95 duration-300">
      <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-6 sm:p-8 shadow-2xl relative">
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-rwb-red text-white font-orbitron text-[9px] font-black px-3 py-1 rounded-md uppercase tracking-widest shadow-md">
          Acesso Restrito
        </div>

        <div className="text-center mt-3 mb-6 space-y-1">
          <h1 className="font-orbitron font-black text-xl text-white tracking-wider uppercase">
            Autenticação <span className="text-rwb-red">QG</span>
          </h1>
          <p className="text-zinc-500 text-xs">Valide as credenciais para descriptografar os pacotes</p>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); const formData = new FormData(e.currentTarget); startTransition(() => { formAction(formData); }); }} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold block">Usuário de Frota</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-zinc-600">
                <FontAwesomeIcon icon={faIdBadge} className="w-3.5 h-3.5" />
              </span>
              <input type="text" name="usuario" required disabled={isPending} placeholder="ex: rwb_motorista" className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-10 pr-4 py-2.5 text-zinc-200 text-sm focus:outline-none focus:border-rwb-red focus:ring-1 focus:ring-rwb-red/40 transition disabled:opacity-50 font-mono" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold block">Chave do Comboio</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-zinc-600">
                <FontAwesomeIcon icon={faLock} className="w-3.5 h-3.5" />
              </span>
              <input type="password" name="senha" required disabled={isPending} placeholder="••••••••" className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-10 pr-4 py-2.5 text-zinc-200 text-sm focus:outline-none focus:border-rwb-red focus:ring-1 focus:ring-rwb-red/40 transition disabled:opacity-50 font-mono" />
            </div>
          </div>

          {state.message && !state.success && (
            <div className="text-xs text-rwb-red bg-rwb-red/5 border border-rwb-red/20 p-3 rounded-lg text-center font-medium font-mono">
              {state.message}
            </div>
          )}

          <button type="submit" disabled={isPending} className="w-full py-3.5 bg-rwb-red hover:bg-red-700 text-white font-bold rounded-lg transition duration-200 uppercase tracking-wider font-orbitron text-xs flex items-center justify-center gap-2 shadow-lg disabled:bg-zinc-900 disabled:text-zinc-600 cursor-pointer">
            <FontAwesomeIcon icon={isPending ? faSpinner : faKey} className={`text-xs ${isPending ? 'animate-spin' : ''}`} />
            <span>{isPending ? 'Checando Tacógrafo...' : 'Conectar ao Servidor'}</span>
          </button>
        </form>
      </div>
    </main>
  );
}