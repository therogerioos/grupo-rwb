import { getDownloads } from '@/lib/api';
import { notFound } from 'next/navigation';
import { ClientDownloadsPage } from './client-page';
import { cookies } from 'next/headers';


export default async function Page() {
  const cookieStore = await cookies();
  
  // Pegamos o login do usuário salvo no cookie de sessão segura
  const usuarioLogado = cookieStore.get('rwb_user_login')?.value;

  const listaDeArquivos = await getDownloads(usuarioLogado);

  if (!listaDeArquivos || listaDeArquivos.length === 0) {
    notFound();
  }

  return <ClientDownloadsPage listaDeArquivos={listaDeArquivos} />;
}