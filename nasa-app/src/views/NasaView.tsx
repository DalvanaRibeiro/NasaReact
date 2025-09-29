// src/views/NasaView.tsx

// Importa hooks do React:
// - useEffect: executa código quando o componente monta/atualiza.
// - useState: cria e gerencia estados dentro do componente.
import { useEffect, useState } from "react";

// Importa o controller que contém a lógica de buscar os dados da API.
import { fetchNasaApod } from "../controllers/nasaController";

// Importa apenas o TIPO NasaApod para tipar o estado "data".
import type { NasaApod } from "../models/nasaModel";

// Componente principal da View (tela da aplicação).
export default function NasaView() {
  /**
   * Estados do componente (React State):
   * ------------------------------------
   * - data: guarda os dados retornados pela API (ou null se ainda não tem).
   * - loading: booleano que indica se está carregando.
   * - error: guarda uma mensagem de erro, caso exista.
   * - date: string usada para armazenar a data escolhida no input.
   */
  const [data, setData] = useState<NasaApod | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [date, setDate] = useState<string>("");

  /**
   * useEffect roda uma vez quando o componente é montado ([] dependências vazias).
   * Aqui ele chama o Controller (fetchNasaApod) para buscar a APOD do dia atual.
   */
  useEffect(() => {
    fetchNasaApod(setData, setLoading, setError);
  }, []);

  /**
   * Função chamada quando o usuário clica no botão "Buscar".
   * Só dispara a busca se o usuário escolheu uma data no input.
   */
  const handleSearch = () => {
    if (date) {
      fetchNasaApod(setData, setLoading, setError, date);
    }
  };

  // Caso esteja carregando, mostra apenas a mensagem "Carregando..."
  if (loading) return <p>Carregando...</p>;

  // Caso tenha erro, mostra a mensagem do erro.
  if (error) return <p>Erro: {error}</p>;

  /**
   * Renderização principal do componente:
   * - Título da aplicação.
   * - Input para escolher data + botão de busca.
   * - Dados retornados pela API (condicional: só aparece se "data" não for null).
   */
  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>🌌 NASA Astronomy Picture of the Day</h1>

      {/* Área de input + botão */}
      <div style={{ margin: "20px" }}>
        <input
          type="date"                  // Campo de seleção de data.
          value={date}                 // Estado "date" controla o valor do input.
          onChange={(e) => setDate(e.target.value)} // Atualiza "date" ao mudar.
        />
        <button onClick={handleSearch} style={{ marginLeft: "10px" }}>
          Buscar
        </button>
      </div>

      {/* Renderização condicional: só mostra se "data" não for null */}
      {data && (
        <>
          <h2>{data.title}</h2>   {/* Título da APOD */}
          <p>{data.date}</p>      {/* Data da APOD */}

          {/* Se o conteúdo for imagem, renderiza <img>, senão, <iframe> */}
          {data.media_type === "image" ? (
            <img
              src={data.url}
              alt={data.title}
              style={{ maxWidth: "80%", borderRadius: "12px" }}
            />
          ) : (
            <iframe
              src={data.url}
              title={data.title}
              width="640"
              height="360"
              allow="autoplay"
            ></iframe>
          )}

          {/* Explicação da imagem/vídeo */}
          <p style={{ marginTop: "20px", maxWidth: "800px", margin: "0 auto" }}>
            {data.explanation}
          </p>
        </>
      )}
    </div>
  );
}
