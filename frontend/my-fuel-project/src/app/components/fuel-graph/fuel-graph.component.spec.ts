import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FuelGraphComponent } from './fuel-graph.component';

describe('FuelGraphComponent', () => {
  let component: FuelGraphComponent;
  let fixture: ComponentFixture<FuelGraphComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FuelGraphComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FuelGraphComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
