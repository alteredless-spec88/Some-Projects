import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { API_PREFIX } from './tokens';
import { filter, Observable } from 'rxjs';
import { CreateListingPayload, Listing, ListingFilters, ListingWithUser } from '../models/listing.model';
import { CreateReservationPayload, Reservation, ReservationFilters, ReservationWithListing, } from '../models/reservation.modal';


@Injectable({
  providedIn: 'root',
})
export class ReservationService {
    private http = inject(HttpClient)
    private apiPrefix = inject(API_PREFIX)
    create(payload: CreateReservationPayload): Observable<Reservation> {
        
        return this.http.post<Reservation>(`${this.apiPrefix}/api/reservations`, payload)
    }

        getAll(filters: ReservationFilters = {}): Observable<ReservationWithListing[]> { 
        const params = Object.entries(filters).reduce((acc, [key, value]) => {
            return value ? acc.set(key, value) : acc;
        }, new HttpParams());
        return this.http.get<ReservationWithListing[]>(`${this.apiPrefix}/api/reservations`, { params });
    }

        getByListingId(listingId: string): Observable<ReservationWithListing[]> {        
        return this.getAll({listingId});
    }

        delete(reservationId: string): Observable<{deleted: boolean}> {        
        return this.http.delete<{deleted: boolean}>(`${this.apiPrefix}/api/reservations/${reservationId}`)
    }

}
