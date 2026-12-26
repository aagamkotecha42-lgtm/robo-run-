import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ProductsType } from '../models/precision-maker-robotics-catalog/products-type';
import { PrecisionMakerRoboticsCatalog } from '../static-data/precision-maker-robotics-catalog';

@Injectable({
  providedIn: 'root'
})
export class PrecisionMakerRoboticsCatalogService {
  public getProducts(): Observable<ProductsType[]> {
    return of(PrecisionMakerRoboticsCatalog['ProductsType']);
  }
}
