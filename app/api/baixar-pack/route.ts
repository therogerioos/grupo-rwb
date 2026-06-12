import { cookies } from 'next/headers';
import { NextResponse, NextRequest } from 'next/server';
import { getDownloads } from '@/lib/api';
import * as cheerio from 'cheerio';

export async function GET(request: NextRequest) {
  const cookieStore = await cookies();
  const token = cookieStore.get('rwb_access_token')?.value;

  // 1. Proteção de acesso à rota
  if (!token || token !== 'AUTHORIZED_SESSION_KEY') {
    return new NextResponse('Acesso negado. Valide seu tacógrafo.', { status: 403 });
  }

  // 2. Pega o ID enviado pela URL (Ex: /api/baixar-pack?id=1)
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  if (!id) {
    return new NextResponse('ID do arquivo não fornecido.', { status: 400 });
  }

  try {
    // 3. Busca a lista de downloads da planilha e acha o arquivo pelo ID
    const arquivos = await getDownloads();
    const arquivoItem = arquivos.find(item => item.id === id);

    if (!arquivoItem || !arquivoItem.linkDownload) {
      return new NextResponse('Arquivo não encontrado no catálogo da frota.', { status: 404 });
    }

    // 4. Acessa a página do MediaFire cadastrada na planilha para pegar o link direto atualizado
    const pularAnunciosRes = await fetch(arquivoItem.linkDownload, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36...'
      }
    });
    
    const html = await pularAnunciosRes.text();
    const $ = cheerio.load(html);
    const linkDiretoAtualizado = $('#downloadButton').attr('href');

    if (!linkDiretoAtualizado) {
      throw new Error('Não foi possível encontrar o botão de download no MediaFire.');
    }

    // 5. Faz o streaming do arquivo .scs usando o nome cadastrado na planilha
    const downloadRes = await fetch(linkDiretoAtualizado);
    if (!downloadRes.ok) throw new Error('Erro ao baixar o arquivo do MediaFire.');

    return new NextResponse(downloadRes.body, {
      headers: {
        'Content-Type': 'application/octet-stream',
        // Usa dinamicamente o nome do arquivo da planilha (Ex: SKINS_BUS_GRUPO_RWB.scs)
        'Content-Disposition': `attachment; filename="${arquivoItem.nomeArquivo}"`,
      },
    });

  } catch (error) {
    console.error('Erro no Proxy de Download Dinâmico:', error);
    return new NextResponse('Erro interno ao processar o download.', { status: 500 });
  }
}