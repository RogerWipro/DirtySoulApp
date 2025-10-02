import { TestBed } from '@angular/core/testing';

import { MusicasInterceptor } from './musicas-interceptor';

describe('MusicasInterceptor', () => {
  let service: MusicasInterceptor;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MusicasInterceptor);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
