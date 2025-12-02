import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MenuHamburguerComponent } from '../../components/menu-hamburguer/menu-hamburguer.component';
import { CabecalhoComponent } from '../../components/cabecalho/cabecalho.component';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-contact',
  imports: [MenuHamburguerComponent, CabecalhoComponent, RouterModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {

  constructor(private router: Router) {}

  openInNewTab(event: MouseEvent) {
    event.preventDefault();

    const url = this.router.serializeUrl(
      this.router.createUrlTree(['/termouso'])
    );

    window.open(url, '_blank');
  }

  onSubmit(form: NgForm) {
    if (form.valid) {
      console.log('Dados do formulário:', form.value);
      alert('Formulário enviado com sucesso!');
      form.resetForm();
    } else {
      alert('Por favor, preencha todos os campos obrigatórios.');
    }
  }
}