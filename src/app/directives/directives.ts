import { Component } from '@angular/core';
import { NgIf, NgForOf, NgClass, NgStyle } from '@angular/common';

@Component({
  selector: 'app-directives',
  standalone: true,
  imports: [NgIf, NgForOf, NgClass, NgStyle],
  templateUrl: './directives.html',
  styleUrl: './directives.css'
})
export class Directives {

  isVisible = true;
  isActive = false;
  color = 'red';

  items = ['Angular', 'React', 'Vue'];

  toggle() {
    this.isVisible = !this.isVisible;
    this.isActive = !this.isActive;
  }

  changeColor() {
    this.color = this.color === 'red' ? 'blue' : 'red';
  }
}
