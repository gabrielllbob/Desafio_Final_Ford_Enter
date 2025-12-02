import { Component } from '@angular/core';
import { CabecalhoComponent } from '../../components/cabecalho/cabecalho.component';
import { BannerLoginComponent } from '../../components/login/banner-login/banner-login.component';
import { FormularioLoginComponent } from '../../components/login/formulario-login/formulario-login.component';
import { MenuHamburguerComponent } from '../../components/menu-hamburguer/menu-hamburguer.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CabecalhoComponent, BannerLoginComponent, FormularioLoginComponent, MenuHamburguerComponent],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

}
