import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeImportComponentComponent } from './employee-import-component.component';

describe('EmployeeImportComponentComponent', () => {
  let component: EmployeeImportComponentComponent;
  let fixture: ComponentFixture<EmployeeImportComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EmployeeImportComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeImportComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
