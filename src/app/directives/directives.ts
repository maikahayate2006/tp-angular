import { Component } from '@angular/core';
import {NgClass, NgIf, NgStyle} from '@angular/common';

@Component({
  selector: 'app-directives',
  imports: [
    NgIf,
    NgClass,
    NgStyle
  ],
  templateUrl: './directives.html',
  styleUrl: './directives.css',
})
export class Directives {
  isVisible = true;

  toggle() {
    this.isVisible = !this.isVisible;
  }

  items = ['Angular', 'Laravel', 'Python'];
  isActive = false;

  color = 'blue';

  changeColor() {
    this.color = this.color === 'blue' ? 'red' : 'green';
  }

}
