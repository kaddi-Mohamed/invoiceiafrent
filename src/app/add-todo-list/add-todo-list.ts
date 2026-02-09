import { Component, EventEmitter, Output  } from '@angular/core';
import { signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { Todo } from '../todo';


@Component({
  selector: 'app-add-todo-list',
  imports: [FormField],
  templateUrl: './add-todo-list.html',
  styleUrl: './add-todo-list.css',
})
export class AddTodoList {
  @Output() todoadded = new EventEmitter<Todo>();
  todoModel = signal<Todo>({
    title: '',
    description: '',
    date:new Date()
  });

  todoForm = form(this.todoModel);
  onSubmit(todo : Event) {
    todo.preventDefault();
    const newTodo: Todo = {...this.todoModel()};
    this.todoadded.emit(newTodo);
    this.todoModel.set({
      title: '',
      description: '',
      date:new Date()
    });
  }
}