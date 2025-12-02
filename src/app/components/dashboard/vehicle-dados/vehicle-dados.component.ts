import { Component, OnDestroy, OnInit } from '@angular/core';
import { catchError, debounceTime, distinctUntilChanged, of, Subject, Subscription, switchMap } from 'rxjs';
import { NgClass, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-vehicle-dados',
  standalone: true,
  imports: [NgIf, NgClass, FormsModule],
  templateUrl: './vehicle-dados.component.html',
  styleUrls: ['./vehicle-dados.component.css']
})
export class VehicleDadosComponent implements OnInit, OnDestroy {
  private readonly intervalo = 2000; 
  vin = '';
  vehicleData: any = null;
  errorMessage = '';
  private searchVin$ = new Subject<string>();
  private sub!: Subscription;

  ngOnInit() {
    
  }

  onKeyUp() {
    this.searchVin$.next(this.vin);
  }

  private showTemporaryError(message: string) {
    this.errorMessage = message;
    setTimeout(() => (this.errorMessage = ''), this.intervalo);
  }

  ngOnDestroy() {
    if (this.sub) this.sub.unsubscribe();
  }
}
