import { Component, input } from '@angular/core';
import { HousingLocationInfo } from '../housinglocation';

@Component({
  imports: [],
  selector: 'app-housing-location',
  styleUrl: './housing-location.scss',
  templateUrl: './housing-location.html',
})
export class HousingLocation {
  housingLocation = input.required<HousingLocationInfo>();

}
