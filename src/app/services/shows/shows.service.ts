/**
 * Serviço para gerenciamento de shows
 * @author Rogerio Santos
 */
import { PdfService } from '../pdf/pdf.service';
import { Musicas } from './../../interfaces/musicas';
import { Show } from './../../interfaces/shows';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ShowsService {
  // Lista interna de shows
  private shows: Show[] = [];
  private showsSubject = new BehaviorSubject<Show[]>([]);

  // Observable para componentes
  shows$: Observable<Show[]> = this.showsSubject.asObservable();

  constructor(private pdfService: PdfService) {}

  // Adiciona um novo show
  addShow(local: string, data: string, repertorio: Musicas[]): void {
    const novoShow: Show = {
      id: Date.now(), // ou use um gerador de IDs
      local,
      data,
      repertorio,
    };
    this.shows.push(novoShow);
    this.showsSubject.next([...this.shows]);
    this.pdfService.gerarPdfShows(novoShow);
  }

  // Remove um show pelo id
  removeShow(id: number): void {
    this.shows = this.shows.filter((show) => show.id !== id);
    this.showsSubject.next([...this.shows]);
  }

  // Lista todos os shows
  getShows(): Show[] {
    return [...this.shows];
  }

  getShowById(id: number): Show | undefined {
    return this.shows.find((show) => show.id === id);
  }

  // Atualiza um show
  updateShow(
    id: number,
    local: string,
    data: string,
    repertorio: Musicas[]
  ): void {
    const idx = this.shows.findIndex((show) => show.id === id);
    if (idx !== -1) {
      this.shows[idx] = { id, local, data, repertorio };
      this.showsSubject.next([...this.shows]);
    }
  }
}
