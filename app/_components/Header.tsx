import Link from "next/link";
import "../globals.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload } from "@fortawesome/free-solid-svg-icons";
import { Logo } from "../_sections/Logo";

export function Header(){
    return (
        <header className="fixed top-0 left-0 w-full z-50 border-b border-rwb-blue/15 bg-rwb-darkest/70 backdrop-blur-md antialiased">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                {/* Alinhamento óptico do Logo */}
                <div className="flex items-center">
                    <Logo />
                </div>

                {/* Navegação com hierarquia limpa e consistente */}
                <nav className="hidden md:flex items-center gap-8">
                    <Link 
                        href="/" 
                        className="text-sm font-medium text-white/80 hover:text-white transition-colors duration-200"
                    >
                        Início
                    </Link>
                    <Link 
                        href="/empresas/rosvia" 
                        className="text-sm font-medium text-white/80 hover:text-white transition-colors duration-200"
                    >
                        Nossas Empresas
                    </Link>
                    
                    {/* Botão de Call-to-Action (CTA) polido */}
                    <Link 
                        href="/downloads" 
                        className="inline-flex items-center gap-2 px-4 py-2 bg-rwb-red hover:bg-rwb-red/90 text-white font-medium rounded-md text-sm transition-all duration-200 shadow-sm shadow-rwb-red/10 active:scale-[0.98]"
                    >
                        <FontAwesomeIcon icon={faDownload} className="w-4 h-4 opacity-90" />
                        <span>Área de Downloads</span>
                    </Link>
                </nav>
            </div>
        </header>
    )
}