import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ThreeDPrintersType } from '../models/robo-run-3d-printer-catalog/three-dprinters-type';
import { RoboRun3dPrinterCatalog } from '../static-data/robo-run-3d-printer-catalog';

@Injectable({
  providedIn: 'root'
})
export class RoboRun3dPrinterCatalogService {
  public getThreeDPrinters(): Observable<ThreeDPrintersType[]> {
    return of(RoboRun3dPrinterCatalog['ThreeDPrintersType']);
  }
}
