import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pipe-example',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pipe-example.html',
  styleUrls: ['./pipe-example.css'],
})
export class PipeExample {

  name = 'Hayate Maika';
  price = 1234.5;
  today = new Date();
  percentage = 0.75;
  message = 'angular est puissant';
  users = ['hayate', 'Khairat', 'Ahmed'];
}
