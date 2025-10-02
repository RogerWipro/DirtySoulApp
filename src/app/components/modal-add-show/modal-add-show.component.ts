import { Show } from './../../interfaces/shows';
import { Observable, of } from 'rxjs';
import { Musicas } from './../../interfaces/musicas';
import { Component, Input } from '@angular/core';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-modal-add-show',
  templateUrl: './modal-add-show.component.html',
  styleUrls: ['./modal-add-show.component.scss'],
  standalone: false,
})
export class ModalAddShowComponent {
  @Input() musicas: Musicas[] = [];
  @Input() show: Show | undefined;
  local: string = '';
  data: string = '';

  constructor(private modalCtrl: ModalController) {}

  ngOnInit() {
    this.carregarShow();
  }

  dismiss() {
    this.modalCtrl.dismiss();
  }

  carregarShow() {
    if (this.show) {
      this.local = this.show.local;
      this.data = this.show.data;
      this.musicas = this.show.repertorio;
    }
  }

  salvar() {
    if (this.local && this.data && this.musicas.length > 0) {
      this.modalCtrl.dismiss({
        local: this.local,
        data: this.data,
        repertorio: this.musicas,
      });
    }
  }
}
