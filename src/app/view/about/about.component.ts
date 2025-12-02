import { Component } from '@angular/core';
import { MenuHamburguerComponent } from '../../components/menu-hamburguer/menu-hamburguer.component';
import { CabecalhoComponent } from '../../components/cabecalho/cabecalho.component';

@Component({
  selector: 'app-about',
  imports: [MenuHamburguerComponent, CabecalhoComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {

}
