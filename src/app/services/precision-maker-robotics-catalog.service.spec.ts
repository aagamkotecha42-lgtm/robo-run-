import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { PrecisionMakerRoboticsCatalogService } from './precision-maker-robotics-catalog.service';

describe('PrecisionMakerRoboticsCatalogService', () => {
  let service: PrecisionMakerRoboticsCatalogService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(PrecisionMakerRoboticsCatalogService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
