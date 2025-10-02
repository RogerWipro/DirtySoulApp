/**
 * Componente raiz da aplicação
 * @author Rogerio Santos
 */
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Platform } from '@ionic/angular';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  constructor(private platform: Platform) {
    this.platform.ready().then(() => {
      document.body.classList.toggle('dark', true);
    });
  }
}
