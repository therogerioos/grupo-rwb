import { getEmpresas } from '@/lib/api';
import { SecaoEmpresas } from '@/app/_sections/Enterprise';
import { Hero } from "./_sections/Hero";
import "./globals.css";

export default async function Home() {
  const listaDeEmpresas = await getEmpresas();
  return (
    <main className="view-transition relative z-10 max-w-7xl mx-auto px-6 py-12 ">
      <Hero/>
      <SecaoEmpresas empresas={listaDeEmpresas} />
    </main>
  );
}
