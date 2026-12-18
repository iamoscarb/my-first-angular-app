import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { HousingService } from '../housing-service';
import { HousingLocation } from '../housing-location/housing-location';
import { HousingLocationInfo } from '../housinglocation';

@Component({
  imports: [HousingLocation],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  private readonly changeDetectorRef = inject(ChangeDetectorRef);
  public housingLocationList: HousingLocationInfo[] = [];
  public filteredLocationList: HousingLocationInfo[] = [];
  private housingService: HousingService = inject(HousingService);

  constructor() {
    this.housingService.getAllHousingLocations()
      .then((housingLocationList: HousingLocationInfo[]) => {
        this.housingLocationList = housingLocationList;
        this.filteredLocationList = housingLocationList;
        this.changeDetectorRef.markForCheck();
      })
  }

  filterResults(text: string) {
    if (!text) {
      this.filteredLocationList = this.housingLocationList;
      return;
    }

    this.filteredLocationList = this.housingLocationList.filter((housingLocation) =>
      housingLocation.city.toLowerCase().includes(text.toLowerCase()))
  }
}
