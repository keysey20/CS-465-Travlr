import { HttpClient } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import type { Observable } from 'rxjs';

import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';
import { BROWSER_STORAGE } from '../storage';


export interface Trip {
  code: string;
  name: string;
  length: string;
  start: string;
  resort: string;
  perPerson: string;
  image: string;
  description: string;
  details?: string;
}

@Injectable({ providedIn: 'root' })
export class TripData {
  constructor(
  private http: HttpClient,
  @Inject(BROWSER_STORAGE) private storage: Storage
  ) {}

  baseUrl = 'http://localhost:3000/api';

  private readonly tripsUrl = '/api/trips';

  getTrips(): Observable<Trip[]> {
    return this.http.get<Trip[]>(this.tripsUrl);
  }

  addTrip(trip: Trip): Observable<Trip> {
    return this.http.post<Trip>(this.tripsUrl, trip);
  }

  getTrip(code: string): Observable<Trip> {
    return this.http.get<Trip>(`${this.tripsUrl}/${encodeURIComponent(code)}`);
  }

  updateTrip(code: string, trip: Trip): Observable<Trip> {
    return this.http.put<Trip>(`${this.tripsUrl}/${encodeURIComponent(code)}`, trip);
  }

// Call to our /login endpoint, returns JWT
login(user: User, passwd: string) : Observable<AuthResponse> {
  // console.log('Inside TripDataService::login');
  return this.handleAuthAPICall('login', user, passwd);
}

// Call to our /register endpoint, creates user and returns JWT
register(user: User, passwd: string) : Observable<AuthResponse> {
  // console.log('Inside TripDataService::register');
  return this.handleAuthAPICall('register', user, passwd);
}

// helper method to process both login and register methods
handleAuthAPICall(endpoint: string, user: User, passwd: string) :
Observable<AuthResponse> {
  // console.log('Inside TripDataService::handleAuthAPICall');
  let formData = {
    name: user.name,
    email: user.email,
    password: passwd
  };

  return this.http.post<AuthResponse>(this.baseUrl + '/' + endpoint,
  formData);
}

}