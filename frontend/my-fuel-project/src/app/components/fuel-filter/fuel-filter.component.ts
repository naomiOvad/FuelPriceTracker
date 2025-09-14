import { Component , Output, EventEmitter} from '@angular/core';
import { FormsModule } from '@angular/forms'; 
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-fuel-filter',
  imports: [CommonModule,FormsModule],
  templateUrl: './fuel-filter.component.html',
  styleUrl: './fuel-filter.component.scss'
})
export class FuelFilterComponent {
  fuelTypes = ["נפטא","בנזין 95 אוקטן נטול עופרת בהזרמה","מזוט על כבד 4000 1% גופרית","בנזין 95 אוקטן נטול עופרת במיכליות","מזוט קל 0.5% גופרית"];
  periods = [ 'חודש', 'חצי שנה', 'שנה'];
  graphType=['bar','line','pie','doughnut','radar','polarArea']
  selectedFuel = 'נפטא';
  selectedPeriod = 'חודש';
  selectgraphType='line';


  getChartLabe(type: string) {
    switch (type) {
      case 'line' :return 'גרף קו';
      case 'bar': return 'גרף עמודות';
      case 'pie': return 'תרשים עוגה';
      case 'doughnut': return 'תרשים דונאט';
      case 'radar': return 'גרף רדאר';
      case 'polarArea': return 'גרף קוטבי';
      default: return type;
    }
  }



  @Output() filterChanged = new EventEmitter<{ fuelType: string, period: string,graphType:string }>();
  onFilterChange() {
    this.filterChanged.emit({ fuelType:this.selectedFuel, period: this.selectedPeriod ,graphType:this.selectgraphType });
  }






}
