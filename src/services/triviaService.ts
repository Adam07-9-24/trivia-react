import axios from "axios";
import type { TriviaResponse } from "@/types/trivia";

const API_URL = "https://opentdb.com/api.php?amount=10";

export const obtenerPreguntasTrivia = async () => {
  const response = await axios.get<TriviaResponse>(API_URL);
  return response.data.results;
};
