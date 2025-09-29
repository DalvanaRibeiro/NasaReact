// src/models/nasaModel.ts

/**
 * Arquivo: nasaModel.ts
 * Papel no MVC: MODEL
 * --------------------------------------------------------------
 * Finalidade:
 *  - Definir a estrutura dos dados que a API da NASA retorna (interface NasaApod).
 *  - Implementar a função que acessa a API pública da NASA (fetch APOD).
 *  - Encapsular toda a lógica de comunicação com a API (separado da View).
 */

/**
 * Interface que descreve o formato dos dados da APOD (Astronomy Picture of the Day).
 * Assim, o TypeScript sabe exatamente quais campos esperar da API.
 */
export interface NasaApod {
  date: string;              // Data da foto ou vídeo (YYYY-MM-DD).
  explanation: string;       // Descrição detalhada fornecida pela NASA.
  hdurl?: string;            // (Opcional) URL da imagem em alta resolução.
  media_type: "image" | "video"; // Tipo do conteúdo retornado: imagem ou vídeo.
  title: string;             // Título da APOD.
  url: string;               // URL principal do conteúdo (imagem ou vídeo).
}

/**
 * Função assíncrona que consulta a API da NASA.
 * @param date (opcional) — string no formato "YYYY-MM-DD" para buscar a APOD de um dia específico.
 * @returns Um objeto do tipo NasaApod (promessa).
 */
export async function getApodData(date?: string): Promise<NasaApod> {
  // Chave de acesso gratuita da NASA (DEMO_KEY).
  // Em produção, o ideal é guardar em variável de ambiente (.env).
  const apiKey = "DEMO_KEY"; 

  // Monta a URL da requisição.
  // Se houver uma data, acrescenta como parâmetro (&date=...).
  const url = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}${
    date ? `&date=${date}` : "" // Condicional: se existir "date", inclui.
  }`;

  // Faz a requisição HTTP para a API da NASA.
  const response = await fetch(url);

  // Se a resposta não for "ok" (status 200-299), lança erro.
  if (!response.ok) {
    throw new Error("Erro ao buscar dados da NASA");
  }

  // Converte a resposta para JSON e retorna no formato NasaApod.
  return await response.json();
}
