/**
 * Interface para shows
 * @author Rogerio Santos
 */
import { Musicas } from "./musicas";

export interface Show {
  id: number;
  local: string;
  data: string; // formato ISO ou 'dd/MM/yyyy'
  repertorio: Musicas[];
}
