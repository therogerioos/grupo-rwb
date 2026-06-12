import Link from "next/link";
import Image from 'next/image';

export function Logo() {

    return(
        <Link href="/" className="flex items-center gap-3">
            <div>
                <div className="flex justify-center items-center gap-3">
                    <span className="font-orbitron font-extrabold text-xl tracking-wider text-white">grupo </span>
                        <Image
                            src="/logo_rwb2.png"
                            alt="Logo RWB"
                            width={100}
                            height={100}
                            style={{ objectFit: 'cover' }}
                            priority
                            />
                </div>
                <div>
                    <span className="block text-[9px] uppercase tracking-widest text-zinc-300 pt-2">Holding de Transportes & Modding</span>
                </div>
            </div>
        </Link>

    )
}