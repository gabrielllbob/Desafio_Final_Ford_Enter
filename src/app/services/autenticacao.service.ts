import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of, tap, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AutenticacaoService {
   private readonly USER_ID_KEY = 'userId';

  constructor() {}

  autenticar(login: string, senha: string, lembrar: boolean): Observable<any> {
    const LOGIN_FIXO = 'admin';
    const SENHA_FIXA = '123456';

    if (login === LOGIN_FIXO && senha === SENHA_FIXA) {
      const response = { id: 1, nome: 'Administrador' };

      return of(response).pipe(
        tap(res => {
          const userId = res.id;

          const storage = lembrar ? localStorage : sessionStorage;
          const otherStorage = lembrar ? sessionStorage : localStorage;

          otherStorage.removeItem(this.USER_ID_KEY);
          storage.setItem(this.USER_ID_KEY, userId.toString());

          console.log(`ID do usuário salvo no ${lembrar ? 'localStorage' : 'sessionStorage'}.`);
        })
      );
    } else {
      return throwError(() => new Error('Login ou senha inválidos.'));
    }
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem(this.USER_ID_KEY) || !!sessionStorage.getItem(this.USER_ID_KEY);
  }

  logout(): void {
    localStorage.removeItem(this.USER_ID_KEY);
    sessionStorage.removeItem(this.USER_ID_KEY);
  }

  getToken(): string | null {
    return localStorage.getItem(this.USER_ID_KEY) || sessionStorage.getItem(this.USER_ID_KEY);
  }
}
