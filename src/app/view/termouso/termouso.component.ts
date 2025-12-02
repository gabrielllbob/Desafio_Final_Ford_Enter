import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { PoliticaprivacidadeComponent } from '../politicaprivacidade/politicaprivacidade.component';

@Component({
  selector: 'app-termouso',
  imports: [RouterModule, PoliticaprivacidadeComponent],
  templateUrl: './termouso.component.html',
  styleUrl: './termouso.component.css'
})
export class TermousoComponent {
  constructor(private router: Router) {}

  openInNewTab(event: MouseEvent) {
    event.preventDefault();

    const url = this.router.serializeUrl(
      this.router.createUrlTree(['/politicaprivacidade'])
    );

    window.open(url, '_blank');
  }

}
