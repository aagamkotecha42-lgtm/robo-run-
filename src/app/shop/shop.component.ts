import { ChangeDetectorRef, Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IGX_CARD_DIRECTIVES, IGX_CHIPS_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_SELECT_DIRECTIVES, IgxBadgeComponent, IgxButtonDirective, IgxIconComponent, IgxSnackbarComponent } from 'igniteui-angular';
import { Subject, takeUntil } from 'rxjs';
import { ProductsType } from '../models/precision-maker-robotics-catalog/products-type';
import { PrecisionMakerRoboticsCatalogService } from '../services/precision-maker-robotics-catalog.service';

@Component({
  selector: 'app-shop',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_SELECT_DIRECTIVES, IGX_CHIPS_DIRECTIVES, IGX_CARD_DIRECTIVES, IgxBadgeComponent, IgxButtonDirective, IgxIconComponent, IgxSnackbarComponent, RouterLink, FormsModule],
  templateUrl: './shop.component.html',
  styleUrls: ['./shop.component.scss']
})
export class ShopComponent implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();
  private changeDetectorRef: ChangeDetectorRef = inject(ChangeDetectorRef);
  public value?: string;
  public precisionMakerRoboticsCatalogProducts: ProductsType[] = [];

  constructor(
    public precisionMakerRoboticsCatalogService: PrecisionMakerRoboticsCatalogService,
  ) {}


  ngOnInit() {
    this.precisionMakerRoboticsCatalogService.getProducts().pipe(takeUntil(this.destroy$)).subscribe(
      data => {
        this.precisionMakerRoboticsCatalogProducts = data;
        this.changeDetectorRef.markForCheck();
      }
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
