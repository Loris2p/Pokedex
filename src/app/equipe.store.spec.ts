import { TestBed } from '@angular/core/testing';
import { EquipeStore } from './equipe.store';

describe('EquipeStore', () => {
  let service: EquipeStore;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EquipeStore);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
