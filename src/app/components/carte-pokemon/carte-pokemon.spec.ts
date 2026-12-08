import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CartePokemon } from './carte-pokemon';
import { provideRouter } from '@angular/router';

describe('CartePokemon', () => {
  let component: CartePokemon;
  let fixture: ComponentFixture<CartePokemon>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CartePokemon],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(CartePokemon);
    fixture.componentRef.setInput('id', 1);
    fixture.componentRef.setInput('name', 'bulbasaur');
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
