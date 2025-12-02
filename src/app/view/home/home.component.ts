import { Component } from '@angular/core';
import { MenuHamburguerComponent } from '../../components/menu-hamburguer/menu-hamburguer.component';
import { CarouselComponent } from '../../components/carousel/carousel.component';
import { CabecalhoComponent } from '../../components/cabecalho/cabecalho.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [MenuHamburguerComponent, CarouselComponent, CabecalhoComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  carouselItems = [
    { img: '/img/bc2025-1024x596.jpg', title: 'Ultimate Drift inicia temporada 2025 no Mega Space com mais de 50 pilotos inscritos', link: '#' },
    { img: '/img/rp2025-1024x746.jpg', title: 'Ultimate Drift agita Ribeirão Preto no Estádio Palma Travassos', link: '#' },
    { img: '/img/joao2025-1024x682.jpg', title: 'Piracicaba foi o palco da etapa final do Ultimate Drift 2025', link: '#' },
    { img: '/img/megaspace25-768x512.jpg', title: 'Ultimate Drift vive histórico fim de semana em Balneário Camboriú', link: '#' },
    { img: '/img/londrina2025-768x512.jpg', title: 'Ultimate Drift tem início eletrizante da etapa em Londrina com qualify e pré-batalhas acirradas', link: '#' },
    { img: '/img/ultimate-drift-768x511.jpg', title: 'Ultimate Drift terá transmissão ao vivo da MAVTV Brasil em 2025', link: '#' }
  ];
}
