import { ChangeDetectorRef, Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IGX_BANNER_DIRECTIVES, IGX_CARD_DIRECTIVES, IGX_CHIPS_DIRECTIVES, IGX_DIALOG_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_LIST_DIRECTIVES, IGX_SELECT_DIRECTIVES, IgxAvatarComponent, IgxBadgeComponent, IgxButtonDirective, IgxIconComponent, IgxSnackbarComponent } from 'igniteui-angular';
import { Subject, takeUntil } from 'rxjs';
import { ThreeDPrintersType } from '../models/robo-run-3d-printer-catalog/three-dprinters-type';
import { RoboRun3dPrinterCatalogService } from '../services/robo-run-3d-printer-catalog.service';

@Component({
  selector: 'app-cart',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_DIALOG_DIRECTIVES, IGX_BANNER_DIRECTIVES, IGX_SELECT_DIRECTIVES, IGX_CHIPS_DIRECTIVES, IGX_LIST_DIRECTIVES, IGX_CARD_DIRECTIVES, IgxBadgeComponent, IgxIconComponent, IgxAvatarComponent, IgxButtonDirective, IgxSnackbarComponent, FormsModule, RouterLink],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();
  private changeDetectorRef: ChangeDetectorRef = inject(ChangeDetectorRef);
  public buyerEmail?: string;
  public buyerLastName?: string;
  public buyerFirstName?: string;
  public buyerPhone?: string;
  public listSelectedItem?: string;
  public value?: string;
  public value1?: string;
  public value2?: string;
  public value3?: string;
  public roboRun3dPrinterCatalogThreeDPrinters: ThreeDPrintersType[] = [];

  constructor(
    public roboRun3dPrinterCatalogService: RoboRun3dPrinterCatalogService,
  ) {}


  ngOnInit() {
    this.roboRun3dPrinterCatalogService.getThreeDPrinters().pipe(takeUntil(this.destroy$)).subscribe(
      data => {
        this.roboRun3dPrinterCatalogThreeDPrinters = data;
        this.changeDetectorRef.markForCheck();
      }
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
