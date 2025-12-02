import { Routes } from '@angular/router';
import { LoginComponent } from './view/login/login.component';
import { HomeComponent } from './view/home/home.component';
import { autenticacaoGuard } from './services/autenticacao.guard';
import { DashboardComponent } from './view/dashboard/dashboard.component';
import { ContactComponent } from './view/contact/contact.component';
import { AboutComponent } from './view/about/about.component';
import { TermousoComponent } from './view/termouso/termouso.component';
import { PoliticaprivacidadeComponent } from './view/politicaprivacidade/politicaprivacidade.component';

export const routes: Routes = [
    {
        path: 'dashboard',
        component: DashboardComponent,
        canActivate: [autenticacaoGuard]
    },
    {
        path: 'home',
        component: HomeComponent
    },
    {
        path: 'contact',
        component: ContactComponent
    },
    {
        path: 'about',
        component: AboutComponent
    },
    {
        path: 'termouso',
        component: TermousoComponent
    },
    {
        path: 'politicaprivacidade',
        component: PoliticaprivacidadeComponent
    },
    { path: 'login', component: LoginComponent },
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    { path: '**', redirectTo: '/home' }
];
