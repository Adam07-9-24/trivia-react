import axios from "axios";
import type { TriviaQuestion, TriviaResponse } from "@/types/trivia";

const API_URL = "https://opentdb.com/api.php?amount=10";
const CACHE_KEY = "trivia_questions";

export const obtenerPreguntasTrivia = async (): Promise<TriviaQuestion[]> => {
  const preguntasGuardadas = sessionStorage.getItem(CACHE_KEY);

  if (preguntasGuardadas) {
    return JSON.parse(preguntasGuardadas);
  }

  const response = await axios.get<TriviaResponse>(API_URL);
  const preguntas = response.data.results;

  sessionStorage.setItem(CACHE_KEY, JSON.stringify(preguntas));

  return preguntas;
};
