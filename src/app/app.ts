import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';





@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    FormsModule,
    RouterOutlet,
    RouterLinkActive,
    RouterLink,
    HttpClientModule
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('project');

  name = "hayate";

  images = [
    { src: 'https://picsum.photos/200/150?random=1', alt: 'Image 1', titre: 'Paysage' },
    { src: 'https://picsum.photos/200/150?random=2', alt: 'Image 2', titre: 'Architecture' },
    { src: 'https://picsum.photos/200/150?random=3', alt: 'Image 3', titre: 'Nature' }
  ];

  imageSelectionnee = this.images[0];
  boutonDesactive = true;

  onClick() {
    window.alert("test");
  }

  profil = {
    prenom: '',
    nom: '',
    age: 0,
    email: '',
    biographie: '',
    theme: 'clair'
  };

  getInitiales(): string {
    const p = this.profil.prenom ? this.profil.prenom[0] : '?';
    const n = this.profil.nom ? this.profil.nom[0] : '?';
    return (p + n).toUpperCase();
  }
}
