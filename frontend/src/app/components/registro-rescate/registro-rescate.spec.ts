import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegistroRescate } from './registro-rescate';

describe('RegistroRescate', () => {
  let component: RegistroRescate;
  let fixture: ComponentFixture<RegistroRescate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistroRescate],
    }).compileComponents();

    fixture = TestBed.createComponent(RegistroRescate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
