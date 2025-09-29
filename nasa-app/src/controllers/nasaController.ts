/**
 * Arquivo: src/controllers/nasaController.ts
 * Papel no MVC: CONTROLLER
 * --------------------------------------------------------------
 * Finalidade:
 *  - Orquestrar a busca da APOD (Astronomy Picture of the Day).
 *  - Conversar com o Model (getApodData) e repassar o resultado
 *    para a View via setStates do React (setData, setLoading, setError).
 *  - Encapsular a lógica de "carregando/sucesso/erro".
 *  - Aceitar uma data opcional para buscar a APOD de um dia específico.
 */

// Importa do Model a FUNÇÃO real que faz a chamada HTTP à API da NASA.
import { getApodData } from "../models/nasaModel";

// Importa apenas o TIPO (type-only import) para tipar corretamente o estado.
// (Com 'verbatimModuleSyntax' do TS, tipos devem vir com 'import type').
import type { NasaApod } from "../models/nasaModel";

/**
 * Função assíncrona que a View chama para obter a APOD.
 * Recebe os "setStates" do React para atualizar a UI:
 *  - setData: guarda o objeto retornado da API (ou null).
 *  - setLoading: sinaliza "carregando" antes/depois da chamada.
 *  - setError: guarda uma mensagem de erro (ou null).
 * Parâmetro opcional:
 *  - date?: string — ISO "YYYY-MM-DD" para buscar outra data.
 */
export async function fetchNasaApod(
  // setData atualiza o estado 'data' com um NasaApod ou null.
  setData: React.Dispatch<React.SetStateAction<NasaApod | null>>,
  // setLoading liga/desliga o indicador de carregamento (spinner/skeleton).
  setLoading: React.Dispatch<React.SetStateAction<boolean>>,
  // setError guarda uma mensagem de erro para a View exibir (ou null para limpar).
  setError: React.Dispatch<React.SetStateAction<string | null>>,
  // date é opcional; se vier, o Model busca a APOD desse dia.
  date?: string
) {
  // Antes de iniciar a requisição, informa à UI que está carregando.
  setLoading(true);

  try {
    // Chama o Model para buscar os dados da NASA (pode levar algum tempo).
    // 'await' pausa aqui até a resposta chegar ou erro acontecer.
    const data = await getApodData(date);

    // Se deu tudo certo, envia os dados para a View via estado.
    setData(data);
  } catch (err: any) {
    // Se algo falhar (rede, limite de requisições, data inválida, etc.),
    // guarda a mensagem para a View mostrar um feedback amigável.
    setError(err.message);
  } finally {
    // Independente de sucesso ou erro, desliga o "carregando".
    setLoading(false);
  }
}
