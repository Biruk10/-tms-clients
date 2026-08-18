import { TestBed } from '@angular/core/testing';
import { EnrollmentService } from './enrollment';

describe('EnrollmentService', () => {
  let service: any;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EnrollmentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
