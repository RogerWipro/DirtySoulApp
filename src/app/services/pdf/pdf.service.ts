import { Musicas } from './../../interfaces/musicas';
import { Show } from './../../interfaces/shows';
import { Injectable } from '@angular/core';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

@Injectable({
  providedIn: 'root'
})
export class PdfService {
  gerarPdfShows(show: Show) {
    const doc = new jsPDF();

    doc.setFontSize(32);
    doc.text(`Dirty Soul - ${show.local}`, 14, 20);

    let startY = 30;
    doc.setFontSize(12);
    doc.text(`Data: ${show.data}`, 14, startY);

    // Tabela do repertório
    const repertorio = show.repertorio.map((musica: Musicas) => [
      musica.titulo,
      musica.banda,
      musica.tempo,
      musica.genero
    ]);

    autoTable(doc, {
      head: [['Título', 'Banda']],
      body: repertorio,
      startY: startY + 18,
      theme: 'grid',
      styles: { fontSize: 16 },
      headStyles: { fillColor: [41, 128, 185] }
    });

    // Atualiza startY para o próximo show, considerando o tamanho da tabela
    const tableHeight = (repertorio.length + 1) * 10 + 10;
    startY += tableHeight + 40;
    // Se passar do fim da página, adiciona nova página

    doc.save(`${show.local}-${show.data}.pdf`);
  }
}
