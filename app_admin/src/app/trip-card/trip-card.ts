
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Trip } from '../services/trip-data';
import { Authentication } from '../services/authentication';

@Component({
  selector: 'app-trip-card',
  imports: [RouterLink, CommonModule],
  templateUrl: './trip-card.html',
  styleUrl: './trip-card.css'
})
export class TripCard {
  readonly trip = input.required<Trip>();

  constructor(
    private authenticationService: Authentication
  ) {}

  public isLoggedIn()
  {
    return this.authenticationService.isLoggedIn();
  }
}
