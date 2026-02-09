import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodoCart } from './todo-cart';

describe('TodoCart', () => {
  let component: TodoCart;
  let fixture: ComponentFixture<TodoCart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodoCart]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodoCart);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
