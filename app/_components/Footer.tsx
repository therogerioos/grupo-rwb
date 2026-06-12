import { Logo } from "../_sections/Logo";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDiscord, faInstagram, faYoutube } from '@fortawesome/free-brands-svg-icons';
import Link from "next/link";

export function Footer() {
    // Calculado diretamente na renderização (Removido 'use client' desnecessário)
    const ano = new Date().getFullYear(); 

    return (
        <footer className="relative z-10 border-t border-zinc-800 bg-rwb-darkest pt-20 pb-10 antialiased">
            <div className="max-w-7xl mx-auto px-6">
                
                {/* Grid Principal */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-y-12 gap-x-8 pb-12 border-b border-zinc-800/40">
                    
                    {/* Coluna Institucional */}
                    <div className="lg:col-span-6 space-y-5">
                        <div className="flex items-center">
                            <Logo />
                        </div>
                        <p className="text-sm text-zinc-400 leading-relaxed max-w-md font-normal">
                            Uma holding virtual de alta performance voltada ao desenvolvimento de simulações realistas, gerenciamento de frotas e modding avançado para Euro Truck Simulator 2 e American Truck Simulator.
                        </p>
                        {/* Redes Sociais Unificadas e Elegantes */}
                        <div className="flex items-center gap-2.5 pt-1">
                            {[
                                { icon: faDiscord, title: "Discord Oficial", href: "/" },
                                { icon: faYoutube, title: "Canal do YouTube", href: "/" },
                                { icon: faInstagram, title: "Instagram da Frota", href: "/" }
                            ].map((social, index) => (
                                <Link 
                                    key={index}
                                    href={social.href} 
                                    className="w-9 h-9 rounded-md bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 hover:border-zinc-700 transition-all duration-200" 
                                    title={social.title}
                                >
                                    <FontAwesomeIcon icon={social.icon} className="w-4 h-4" />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Coluna: Linhas de Ônibus */}
                    <div className="lg:col-span-3 space-y-4">
                        <h4 className="font-orbitron font-medium text-[11px] uppercase tracking-[0.15em] text-rwb-green/90">
                            Linhas de Ônibus
                        </h4>
                        <ul className="space-y-2.5 text-sm text-zinc-400">
                            {["ROSVIA", "ROGGERTUR", "Princesa do Sertão", "Expresso Paranaense", "Guarapuava Transportes", "Transportes Rodoviários Martins"].map((item) => (
                                <li key={item}>
                                    <Link href="#" className="hover:text-zinc-200 transition-colors duration-150 block py-0.5">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Coluna: Divisão de Cargas */}
                    <div className="lg:col-span-3 space-y-4">
                        <h4 className="font-orbitron font-medium text-[11px] uppercase tracking-[0.15em] text-rwb-red/90">
                            Divisão de Cargas
                        </h4>
                        <ul className="space-y-2.5 text-sm text-zinc-400">
                            {["ROSCARGO", "JVU Transportadora", "Unger Transportes", "Martins Logística e Cargas"].map((item) => (
                                <li key={item}>
                                    <Link href="#" className="hover:text-zinc-200 transition-colors duration-150 block py-0.5">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Sub-footer (Copyright e Termos) */}
                <div className="flex flex-col lg:flex-row justify-between items-center gap-4 pt-8 text-xs text-zinc-500">
                    <div className="flex flex-wrap justify-center lg:justify-start items-center gap-x-3 gap-y-1.5 text-center lg:text-left">
                        <span>&copy; {ano} <strong className="font-semibold text-zinc-400">Grupo RWB</strong>.</span>
                        <span className="hidden sm:inline text-zinc-800">|</span>
                        <span>Desenvolvido por <Link href="https://www.therogerioos.com.br" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-300 transition-colors font-medium text-zinc-400">THEROGERIOOS</Link></span>
                    </div>
                    
                    <div className="flex gap-5 font-normal text-zinc-500">
                        <Link href="/regulamento-interno" className="hover:text-zinc-300 transition-colors">Regulamento Interno</Link>
                        <Link href="/termos-de-uso" className="hover:text-zinc-300 transition-colors">Termos de Uso de Mods</Link>
                    </div>
                </div>

            </div>
        </footer>
    );
}