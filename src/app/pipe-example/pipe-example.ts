import { Component } from '@angular/core';
import {
  CurrencyPipe,
  DatePipe,
  DecimalPipe, JsonPipe,
  LowerCasePipe,
  PercentPipe, SlicePipe,
  TitleCasePipe,
  UpperCasePipe
} from '@angular/common';
import {ResumePipe} from '../resume-pipe';

@Component({
  selector: 'app-pipe-example',
  imports: [
    UpperCasePipe,
    LowerCasePipe,
    TitleCasePipe,
    DatePipe,
    CurrencyPipe,
    PercentPipe,
    DecimalPipe,
    JsonPipe,
    SlicePipe,
    ResumePipe
  ],
  templateUrl: './pipe-example.html',
  styleUrl: './pipe-example.css',
})
export class PipeExample {
  name = 'Maika Hayate';
  price = 1234.5;
  today = new Date();
  percentage = 0.75;
  message = 'angular est puissant';
  users = ['Hayate', 'Khaira', 'Ahmed'];

}
