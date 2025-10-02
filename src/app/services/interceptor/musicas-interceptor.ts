import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpInterceptor,
  HttpHandler,
  HttpRequest,
  HttpResponse
} from '@angular/common/http';
import { Observable, of } from 'rxjs';

// Importe o JSON diretamente
import musicas from '../../utils/mock/response.json'; // ajuste o caminho conforme necessário

@Injectable()
export class MusicasInterceptorService implements HttpInterceptor {

  private musicas = musicas;

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    if (req.method === 'GET' && req.url.endsWith('/api/musicas')) {
      return of(new HttpResponse({ status: 200, body: this.musicas }));
    }
    return next.handle(req);
  }
}
