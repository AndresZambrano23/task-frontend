import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TaskServiceService } from './services/task-service.service';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  title = 'task-frontend';

  constructor(private readonly taskService: TaskServiceService) {

  }
  ngOnInit(): void {
    this.taskService.getTasks().subscribe(res => {
      console.log('res', res);
    })
  }

}
