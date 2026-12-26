import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { IgxBadgeComponent, IgxIconComponent, IGX_LIST_DIRECTIVES, IgxAvatarComponent, IGX_INPUT_GROUP_DIRECTIVES, IgxButtonDirective, IGX_CARD_DIRECTIVES, IGX_DIALOG_DIRECTIVES, IgxSnackbarComponent, IGX_BANNER_DIRECTIVES, IGX_CHIPS_DIRECTIVES, IGX_SELECT_DIRECTIVES } from 'igniteui-angular';
import { CartComponent } from './cart.component';

describe('CartComponent', () => {
  let component: CartComponent;
  let fixture: ComponentFixture<CartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CartComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, RouterTestingModule, HttpClientTestingModule, IgxBadgeComponent, IgxIconComponent, IGX_LIST_DIRECTIVES, IgxAvatarComponent, IGX_INPUT_GROUP_DIRECTIVES, IgxButtonDirective, IGX_CARD_DIRECTIVES, IGX_DIALOG_DIRECTIVES, IgxSnackbarComponent, IGX_BANNER_DIRECTIVES, IGX_CHIPS_DIRECTIVES, IGX_SELECT_DIRECTIVES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
