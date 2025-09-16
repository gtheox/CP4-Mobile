// src/services/api.js
export const fetchQuotes = async () => {
  const response = await fetch("https://type.fit/api/quotes");
  if (!response.ok) {
    throw new Error("Erro ao buscar frases");
  }
  return response.json();
};
