import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CartePokemon } from './carte-pokemon';

describe('CartePokemon', () => {
  let component: CartePokemon;
  let fixture: ComponentFixture<CartePokemon>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CartePokemon],
    }).compileComponents();

    fixture = TestBed.createComponent(CartePokemon);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
