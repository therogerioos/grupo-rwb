'use server';

import { cookies } from 'next/headers';
import { z } from 'zod';

interface ActionState {
  success: boolean;
  error: "LOCKED" | "VALIDATION" | "CONFIG" | "AUTH" | null;
  message: string;
  nomePiloto?: string;
  usuarioLogin?: string;
}

// Schema de Validação e Sanitização Estrita com Zod
const loginSchema = z.object({
  usuario: z
    .string()
    .trim()
    .min(3, { message: "Usuário inválido" })
    .max(30, { message: "Excesso de caracteres" })
    .regex(/^[a-zA-Z0-9_-]+$/, { 
      message: "O usuário deve conter apenas letras, números, hífens ou underlines" 
    }),
  senha: z
    .string()
    .min(4, { message: "Senha muito curta" })
    .max(50, { message: "Excesso de caracteres" })
});

export async function verificarAcessoFrota(prevState: ActionState, formData: FormData): Promise<ActionState> {
  const cookieStore = await cookies();
  
  // 1. Controle de Tentativas de Bloqueio
  const tentativasAtuais = Number(cookieStore.get('rwb_login_attempts')?.value || 0);
  
  if (tentativasAtuais >= 5) {
    return { success: false, error: "LOCKED", message: "Acesso bloqueado por segurança." };
  }

  // 2. Sanitização e Validação do Input
  const dadosBrutos = Object.fromEntries(formData.entries());
  const resultadoValidacao = loginSchema.safeParse(dadosBrutos);

  if (!resultadoValidacao.success) {
    // 💡 Ajustado: Retorna a primeira mensagem personalizada definida no Schema (ex: "Usuário inválido")
    return { success: false, error: "VALIDATION", message: resultadoValidacao.error.message };
  }

  const { usuario, senha } = resultadoValidacao.data;

  // 3. Validação Dinâmica com o JSON do .env
  const jsonBruto = process.env.RWB_FLEET_CREDENTIALS;

  if (!jsonBruto) {
    console.error("ERRO CRÍTICO: RWB_FLEET_CREDENTIALS não foi definida no arquivo .env");
    return { success: false, error: "CONFIG", message: "Erro interno no servidor de autenticação." };
  }

  try {
    // Converte a string do .env em um objeto Javascript iterável
    const credenciaisFrotas = JSON.parse(jsonBruto);

    const dadosUsuario = credenciaisFrotas[usuario];

    // Verifica se o usuário existe como chave do objeto E se a senha bate com o valor correspondente
    if (dadosUsuario && dadosUsuario.senha === senha) {
      
      // Sucesso: Reseta o contador de erros e gera o token de acesso (Sessão de 2 horas)
      cookieStore.delete('rwb_login_attempts');
      cookieStore.set('rwb_user_login', usuario, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 120,
        path: '/'
      });
      cookieStore.set('rwb_access_token', 'AUTHORIZED_SESSION_KEY', {
        httpOnly: true, // Proteção máxima contra ataques XSS
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 120, // 2 Horas
        path: '/'
      });

      cookieStore.set('rwb_user_name', dadosUsuario.nome, {
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 120,
        path: '/'
      });

      return { success: true, error: null, message: "Acesso autorizado!", nomePiloto: dadosUsuario.nome, usuarioLogin: usuario };
    }
  } catch (error) {
    console.error("ERRO: Falha ao interpretar o JSON da variável RWB_FLEET_CREDENTIALS no .env", error);
    return { success: false, error: "CONFIG", message: "Formato de credenciais inválido no servidor." };
  }

  // 4. Caso dê Erro: Incrementa o Contador de Falhas
  const novasTentativas = tentativasAtuais + 1;
  cookieStore.set('rwb_login_attempts', String(novasTentativas), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 30, // Mantém o bloqueio ativo por 30 minutos
    path: '/'
  });

  if (novasTentativas >= 5) {
    return { success: false, error: "LOCKED", message: "Tentativas esgotadas." };
  }

  return { 
    success: false, 
    error: "AUTH", 
    message: `Credenciais incorretas. Tentativa ${novasTentativas} de 5.` 
  };
}

// Action auxiliar para resetar o painel durante testes ou via painel admin
export async function resetarTentativasAdmin() {
  const cookieStore = await cookies();
  cookieStore.delete('rwb_login_attempts');
  cookieStore.delete('rwb_access_token');
  cookieStore.delete('rwb_user_name');
  return { success: true };
}