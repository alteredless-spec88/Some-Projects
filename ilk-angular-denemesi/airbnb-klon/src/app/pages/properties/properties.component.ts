import { Component, inject, resource, signal } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { ListingService } from '../../services/listing.service';
import { firstValueFrom } from 'rxjs';
import { HeadingComponent } from "../../shared/heading/heading.component";
import { ListingCardComponent } from "../../components/navbar/listing-card/listing-card.component";

@Component({
  selector: 'app-properties',
  imports: [HeadingComponent, ListingCardComponent],
  templateUrl: './properties.component.html',
})
export class PropertiesComponent {
  private authService = inject(AuthService)
  private listingService = inject(ListingService)
  deletingId = signal<number | null>(null)
  currentUser = this.authService.loadSession()

  listingsResource = resource({
    loader: async () => {
      if (!this.currentUser?.id) return []
      return firstValueFrom(
        this.listingService.getAll({userId: this.currentUser.id})
      )
    }
  })

  onDelete(listingId: number) : void {
    this.deletingId.set(listingId)
    firstValueFrom(this.listingService.delete(listingId))
    .then(() => this.listingsResource.reload())
    .finally(() => this.deletingId.set(null))
  }
}
