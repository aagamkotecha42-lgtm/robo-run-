import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { RouterTestingModule } from '@angular/router/testing';
import { IGX_BANNER_DIRECTIVES, IgxButtonDirective, IgxIconComponent, IGX_CHIPS_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IgxBadgeComponent, IGX_CARD_DIRECTIVES, IgxAvatarComponent, IGX_SELECT_DIRECTIVES, IGX_SLIDER_DIRECTIVES, IGX_DIALOG_DIRECTIVES, IgxSnackbarComponent } from 'igniteui-angular';
import { PrintServiceComponent } from './print-service.component';

describe('PrintServiceComponent', () => {
  let component: PrintServiceComponent;
  let fixture: ComponentFixture<PrintServiceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrintServiceComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, RouterTestingModule, IGX_BANNER_DIRECTIVES, IgxButtonDirective, IgxIconComponent, IGX_CHIPS_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IgxBadgeComponent, IGX_CARD_DIRECTIVES, IgxAvatarComponent, IGX_SELECT_DIRECTIVES, IGX_SLIDER_DIRECTIVES, IGX_DIALOG_DIRECTIVES, IgxSnackbarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrintServiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
