import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddTodoList } from './add-todo-list';

describe('AddTodoList', () => {
  let component: AddTodoList;
  let fixture: ComponentFixture<AddTodoList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddTodoList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddTodoList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
