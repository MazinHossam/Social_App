import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { mygurdGuard } from './mygurd.guard';

describe('mygurdGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => mygurdGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
