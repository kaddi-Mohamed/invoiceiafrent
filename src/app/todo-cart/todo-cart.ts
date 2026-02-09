import { Component, Input } from '@angular/core';
import { Todo } from '../todo';
import { DatePipe } from '@angular/common';


@Component({
  selector: 'app-todo-cart',
  imports: [DatePipe],
  templateUrl: './todo-cart.html',
  styleUrl: './todo-cart.css',
})
export class TodoCart {
  @Input() todo:Todo | null = null;
}
