import { ModalController } from '@ionic/angular';
import { ModalAddShowComponent } from '../components/modal-add-show/modal-add-show.component';
import { Show } from '../interfaces/shows';
import { ShowsService } from './../services/shows/shows.service';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-shows',
  templateUrl: './shows.component.html',
  styleUrls: ['./shows.component.scss'],
  standalone: false,
})
export class ShowsComponent implements OnInit {
  public shows: Show[] = [];
  constructor(
    private showService: ShowsService,
    private modalCtrl: ModalController
  ) {}

  ngOnInit() {
    this.carregarShows();
  }

  carregarShows() {
    this.shows = this.showService.getShows();
  }

  async abrirShow(id: number) {
    const modal = await this.modalCtrl.create({
      component: ModalAddShowComponent,
      componentProps: {
        show: this.showService.getShowById(id),
      },
    });
    await modal.present();

    const { data } = await modal.onDidDismiss();
    if (data) {
      this.showService.updateShow(id, data.local, data.data, data.repertorio);
      this.carregarShows();
    }
  }
}
