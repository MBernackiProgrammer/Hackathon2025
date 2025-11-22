import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GoodEndingComponent } from './good-ending.component';

describe('GoodEndingComponent', () => {
  let component: GoodEndingComponent;
  let fixture: ComponentFixture<GoodEndingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GoodEndingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GoodEndingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
