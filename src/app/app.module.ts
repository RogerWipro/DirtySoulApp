/**
 * Módulo principal da aplicação
 * @author Rogerio Santos
 */
import { MusicasInterceptorService } from './services/interceptor/musicas-interceptor';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';

import { IonicModule, IonicRouteStrategy } from '@ionic/angular';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, IonicModule.forRoot(), AppRoutingModule, HttpClientModule],
  providers: [{ provide: RouteReuseStrategy, useClass: IonicRouteStrategy },{
      provide: HTTP_INTERCEPTORS,
      useClass: MusicasInterceptorService,
      multi: true
    }],
  bootstrap: [AppComponent],
})
export class AppModule {}
