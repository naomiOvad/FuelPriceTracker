import { Component } from '@angular/core';
import { FuelFilterComponent } from '../fuel-filter/fuel-filter.component';
import { FuelGraphComponent } from '../fuel-graph/fuel-graph.component';

@Component({
  selector: 'app-fuel-view',
  imports: [FuelFilterComponent,FuelGraphComponent],
  templateUrl: './fuel-view.component.html',
  styleUrl: './fuel-view.component.scss'
})
export class FuelViewComponent {
  selectedFuelType = '';
  selectedPeriod = '';
  selectgraphType = '';

  onFilterChanged(event: { fuelType: string; period: string; graphType: string }) {
    this.selectedFuelType = event.fuelType;
    this.selectedPeriod = event.period;
    this.selectgraphType = event.graphType;
  }
}
