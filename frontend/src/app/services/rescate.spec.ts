import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { RescateService } from './rescate';

describe('RescateService', () => {
  let service: RescateService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(RescateService);
  });

  it('debe crear el servicio', () => {
    expect(service).toBeTruthy();
  });
});