
import { RouterLink } from '@angular/router';
import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TripCard } from '../trip-card/trip-card';
import { TripData } from '../services/trip-data';
import type { Trip } from '../services/trip-data';
import { Authentication } from '../services/authentication';

@Component({
  selector: 'app-trip-listing',
  imports: [TripCard, RouterLink, CommonModule],
  templateUrl: './trip-listing.html',
  styleUrl: './trip-listing.css'
})
export class TripListing implements OnInit {
  private readonly tripData = inject(TripData);

  readonly trips = signal<Trip[]>([]);
  readonly errorMessage = signal('');

  constructor(
    private authenticationService: Authentication
  ) {}

  ngOnInit(): void {
    this.tripData.getTrips().subscribe({
      next: (trips: Trip[]) => this.trips.set(trips),
      error: () => this.errorMessage.set('Could not load trips. Please try again.')
    });
  }

  public isLoggedIn()
  {
    return this.authenticationService.isLoggedIn();
  }
}
