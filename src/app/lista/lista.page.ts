import { Musicas } from './../interfaces/musicas';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { BehaviorSubject, combineLatest, map, Observable, of, tap } from 'rxjs';
import { ShowsService } from '../services/shows/shows.service';
import { ModalAddShowComponent } from '../components/modal-add-show/modal-add-show.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'lista.page.html',
  styleUrls: ['lista.page.scss'],
  standalone: false,
})
export class ListaPage {
  public musicas$: Observable<Musicas[]> = of([]);
  public musicas: Musicas[] = [];
  public checkedIds: Set<number> = new Set();
  campoOrdenacao$ = new BehaviorSubject<
    'tempo' | 'titulo' | 'banda' | 'genero'
  >('tempo');
  direcaoOrdenacao$ = new BehaviorSubject<'asc' | 'desc'>('asc');
  busca$ = new BehaviorSubject<string>('');

  constructor(
    private http: HttpClient,
    private modalCtrl: ModalController,
    private showsService: ShowsService,
    private router: Router
  ) {}

  ngOnInit() {
    this.carregarMusicas();
  }

  carregarMusicas() {
    this.musicas$ = combineLatest([
      this.http
        .get('/api/musicas')
        .pipe(map((musicas: any) => musicas.musicas)),
      this.campoOrdenacao$,
      this.direcaoOrdenacao$,
      this.busca$,
    ]).pipe(
      map(([musicas, campo, direcao, busca]) => {
        this.musicas = musicas;
        let filtradas = musicas;
        if (busca && busca.trim() !== '') {
          const termo = busca.trim().toLowerCase();
          filtradas = musicas.filter(
            (m: Musicas) =>
              m.titulo.toLowerCase().includes(termo) ||
              m.banda.toLowerCase().includes(termo) ||
              m.genero.toLowerCase().includes(termo)
          );
        }
        return this.ordenarMusicas(filtradas, campo, direcao);
      })
    );
  }

  onCheckChange(id: number, checked: boolean) {
    if (checked) {
      this.checkedIds.add(id);
    } else {
      this.checkedIds.delete(id);
    }
  }

  isChecked(id: number): boolean {
    return this.checkedIds.has(id);
  }

  tempoParaSegundos(tempo: string): number {
    const [min, sec] = tempo.split(':').map(Number);
    return min * 60 + sec;
  }

  get tempoTotal(): string {
    let totalSegundos = 0;
    for (const musica of this.musicas) {
      if (this.checkedIds.has(musica.id)) {
        totalSegundos += this.tempoParaSegundos(musica.tempo);
      }
    }
    totalSegundos = Math.round(totalSegundos * 1.1);
    const horas = Math.floor(totalSegundos / 3600);
    const minutos = Math.floor((totalSegundos % 3600) / 60);
    const segundos = totalSegundos % 60;
    if (horas > 0) {
      return `${horas}:${minutos.toString().padStart(2, '0')}:${segundos
        .toString()
        .padStart(2, '0')}`;
    } else {
      return `${minutos}:${segundos.toString().padStart(2, '0')}`;
    }
  }

  get temSelecionadas(): boolean {
    return this.checkedIds.size > 0;
  }

  ordenarMusicas(
    musicas: Musicas[],
    campo: 'tempo' | 'titulo' | 'banda' | 'genero',
    direcao: 'asc' | 'desc' = 'asc'
  ): Musicas[] {
    return [...musicas].sort((a, b) => {
      let valorA: any;
      let valorB: any;

      if (campo === 'tempo') {
        valorA = this.tempoParaSegundos(a.tempo);
        valorB = this.tempoParaSegundos(b.tempo);
      } else {
        valorA = a[campo].toLowerCase();
        valorB = b[campo].toLowerCase();
      }

      if (valorA < valorB) return direcao === 'asc' ? -1 : 1;
      if (valorA > valorB) return direcao === 'asc' ? 1 : -1;
      return 0;
    });
  }

  ordenarPor(campo: 'tempo' | 'titulo' | 'banda' | 'genero') {
    if (this.campoOrdenacao$.value === campo) {
      // Alterna asc/desc
      this.direcaoOrdenacao$.next(
        this.direcaoOrdenacao$.value === 'asc' ? 'desc' : 'asc'
      );
    } else {
      this.campoOrdenacao$.next(campo);
      this.direcaoOrdenacao$.next('asc');
    }
  }

  isCampoAtivo(campo: string): boolean {
    return this.campoOrdenacao$.value === campo;
  }

  direcao(): string {
    return this.direcaoOrdenacao$.value === 'asc' ? '↑' : '↓';
  }

  onBuscaChange(event: any) {
    this.busca$.next(event.detail.value);
  }

  async abrirModalCadastroShow() {
    let selecionadas: Musicas[] = [];
    for (const musica of this.musicas) {
      if (this.checkedIds.has(musica.id)) {
        selecionadas.push(musica);
      }
    }
    const modal = await this.modalCtrl.create({
      component: ModalAddShowComponent,
      componentProps: {
        musicas: selecionadas,
      },
    });
    await modal.present();

    const { data } = await modal.onDidDismiss();
    if (data) {
      this.showsService.addShow(data.local, data.data, data.repertorio);
      this.checkedIds.clear();
      this.router.navigate(['shows']);
    }
  }
}
