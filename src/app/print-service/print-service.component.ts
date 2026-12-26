import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IGX_BANNER_DIRECTIVES, IGX_CARD_DIRECTIVES, IGX_CHIPS_DIRECTIVES, IGX_DIALOG_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_SELECT_DIRECTIVES, IGX_SLIDER_DIRECTIVES, IgxAvatarComponent, IgxBadgeComponent, IgxButtonDirective, IgxIconComponent, IgxSnackbarComponent } from 'igniteui-angular';

@Component({
  selector: 'app-print-service',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_BANNER_DIRECTIVES, IGX_SELECT_DIRECTIVES, IGX_SLIDER_DIRECTIVES, IGX_DIALOG_DIRECTIVES, IGX_CHIPS_DIRECTIVES, IGX_CARD_DIRECTIVES, IgxButtonDirective, IgxIconComponent, IgxBadgeComponent, IgxAvatarComponent, IgxSnackbarComponent, FormsModule, RouterLink],
  templateUrl: './print-service.component.html',
  styleUrls: ['./print-service.component.scss']
})
export class PrintServiceComponent {
  public projectDetails?: string;
  public infillDensity = 20;
  public materialChoice = 'PLA';
  public value = '0.16mm (Standard)';
  public value1 = '0.4mm Standard';
  public value2 = 'Matte Black';
  public value3?: string;
  public value4?: string;
  public value5?: string;
  public value6?: string;


  public clickResetSpecifications(): void {
    this.materialChoice = 'PLA';
    this.infillDensity = parseFloat('20');
  }
}
