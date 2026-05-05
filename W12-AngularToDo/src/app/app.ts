import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('todo-app');
  tasks:string[] = [];
  newTask: string = '';
  editIndex: number = -1;
  
  addTask(){
    if(this.newTask.trim() === ""){
      return;
    }
    if(this.editIndex === -1){
      this.tasks.push(this.newTask);
    }else{
      this.tasks[this.editIndex]=this.newTask;
      this.editIndex=-1;
    }
    this.newTask='';
  }

  editTask(index: number){
    this.newTask = this.tasks[index];
    this.editIndex = index;
  }

  deleteTask(index: number){
    this.tasks.splice(index,1);
  }
}