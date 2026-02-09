import { Component, signal} from '@angular/core';
import { AddTodoList } from '../add-todo-list/add-todo-list';
import { Todo } from '../todo';
import { TodoCart } from '../todo-cart/todo-cart';

@Component({
  selector: 'app-test',
  imports: [AddTodoList , TodoCart],
  templateUrl: './test.html',
  styleUrl: './test.css',
})
export class Test {
 todoList = signal<Todo[]>([]);

 handleTodoAdded(todo : Todo){
    this.todoList.update((list) => [...list, todo as unknown as Todo]);
 }
}
