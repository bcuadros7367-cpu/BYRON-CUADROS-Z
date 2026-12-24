import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListadoCasos } from './listado-casos';

describe('ListadoCasos', () => {
  let component: ListadoCasos;
  let fixture: ComponentFixture<ListadoCasos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListadoCasos],
    }).compileComponents();

    fixture = TestBed.createComponent(ListadoCasos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
