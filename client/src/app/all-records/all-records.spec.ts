import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllRecords } from './all-records';

describe('AllRecords', () => {
  let component: AllRecords;
  let fixture: ComponentFixture<AllRecords>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllRecords]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllRecords);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
