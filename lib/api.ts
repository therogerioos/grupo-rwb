const SHEET_CSV_URL = process.env.SHEET_LOOKS_CSV_URL;

const SHEET_EMPRESAS_CSV_URL = process.env.SHEET_EMPRESAS_CSV_URL;

export interface DownloadItem {
  id: string;
  descricao: string;
  nomeArquivo: string;
  tipo: string;
  imagem: string;
  linkDownload: string;
  permission: string;
}

export async function getLooks() {

  if (!SHEET_CSV_URL) {
    throw new Error("Problema para buscar informações!");
  }

  try{

    const res = await fetch(SHEET_CSV_URL, {next: { revalidate: 60 }});

    if (!res.ok) throw new Error("Erro ao carregar a aba de empresas");
  
    const text = await res.text();
  
    const lines = text.split('\n').slice(1);
    return lines.map(line => {const [id, link, alt, empresa, hero, about] = line.split(',');
    return { id, link, alt, empresa, hero, about, imagem: link?.trim() };
    }).filter(item => {
      const temAlt = !!item.alt;
      const ehHero = item.hero?.toLowerCase().includes('x');
      return temAlt && ehHero;
    });

  } catch (error) {
    console.error("Falha ao buscar empresas:", error);
    return [];
  }
}


export async function getEmpresas() {

  if (!SHEET_EMPRESAS_CSV_URL) {
    throw new Error("Problema para buscar informações!");
  }

  try {

    const res = await fetch(SHEET_EMPRESAS_CSV_URL, { next: { revalidate: 60 } });

    if (!res.ok) throw new Error("Erro ao carregar a aba de empresas");

    const text = await res.text();
    const lines = text.split(/\r?\n/).slice(1);

    return lines.map(line => {
      // 1. Faz o split usando a Regex que ignora vírgulas dentro de aspas duplas
      const colunas = line.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);

      // 2. Mapeia limpando os espaços e as aspas que o Google Sheets colocou para proteger o texto
      const [id, nome, tipo, sobre, logo, position_image1, position_image2, position_image3] = 
        colunas.map(item => item?.replace(/^"|"$/g, '').trim());

      return {
        id,
        nome,
        tipo,
        sobre, // Agora aceita vírgulas e mantém o "|" para os parágrafos!
        logo,
        imageIds: [position_image1, position_image2, position_image3].filter(Boolean)
      };
    }).filter(item => item.id);
  } catch (error) {
    console.error("Falha ao buscar empresas:", error);
    return [];
  }
}

export async function getDownloads(usuarioLogado?: string): Promise<DownloadItem[]> {
  try {
    const url = process.env.SHEET_DOWNLOADS_CSV_URL;
    if (!url) throw new Error("A variável SHEET_DOWNLOADS_CSV_URL não foi definida.");

    const res = await fetch(url, { next: { revalidate: 60 } }); // Mantém o cache de 1 min global
    if (!res.ok) throw new Error("Erro ao carregar a aba de downloads");

    const text = await res.text();
    const lines = text.split(/\r?\n/).slice(1); // Pula o cabeçalho

    const todosOsArquivos = lines.map(line => {
      const colunas = line.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);

      const [id, descricao, nomeArquivo, tipo, imagem, linkDownload, permission] = 
        colunas.map(item => item?.replace(/^"|"$/g, '').trim());

      return { id, descricao, nomeArquivo, tipo, imagem, linkDownload, permission };
    }).filter(item => item.id);

    if (usuarioLogado) {
      const loginMinusculo = usuarioLogado.toLowerCase();
      return todosOsArquivos.filter(item => {
        const permMinuscula = item.permission?.toLowerCase();
        return permMinuscula === 'todos' || permMinuscula === loginMinusculo;
      });
    }

    return todosOsArquivos;
  } catch (error) {
    console.error("Falha ao buscar dados de download:", error);
    return [];
  }
}