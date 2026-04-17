import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {FirstComponent} from './first-component/first-component';
import { ResumePipe } from './resume-pipe';
import {PipeExample} from './pipe-example/pipe-example';

@Component({
  selector: 'app-root',
  imports: [
    ResumePipe,
    PipeExample
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('first-project');
}
