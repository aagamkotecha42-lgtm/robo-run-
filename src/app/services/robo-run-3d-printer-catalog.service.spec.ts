import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { RoboRun3dPrinterCatalogService } from './robo-run-3d-printer-catalog.service';

describe('RoboRun3dPrinterCatalogService', () => {
  let service: RoboRun3dPrinterCatalogService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(RoboRun3dPrinterCatalogService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
