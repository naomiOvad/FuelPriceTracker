import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { of } from 'rxjs';


export interface FuelRecord {
  date: string;
  productName: string;
  price: string;
}

@Injectable({
  providedIn: 'root'
})


export class FuelService {
  private apiUrl = 'https://localhost:7240/Fuel'; 
  constructor(private http: HttpClient) { }


 getFuelPrices(fuelType: string, period: string,graphType:string): Observable<[]> {
  if (!fuelType || !period || !graphType) {
    console.warn("נא לבחור את כל האפשרויות לפני שליחה");
    return of([]); // מחזיר Observable ריק, מה שמצופה
  }
  return this.http.get<[]>(this.apiUrl, {
    params: {
      fuelType,
      period,
      graphType
    }
  }); 
}
}
