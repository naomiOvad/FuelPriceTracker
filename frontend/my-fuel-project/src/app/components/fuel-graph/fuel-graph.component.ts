import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgChartsModule } from 'ng2-charts';
import { ChartType } from 'chart.js';
import { FuelService, FuelRecord } from '../../services/fuel.service';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-fuel-graph',
  standalone: true,
  imports: [CommonModule, NgChartsModule],
  templateUrl: './fuel-graph.component.html',
  styleUrls: ['./fuel-graph.component.scss']
})
export class FuelGraphComponent implements OnChanges {//@Input() מאפשר לקומפוננטה להגיב לשינויים בערכים שמגיעים מבחוץ דרך 
  @Input() fuelType!: string;
  @Input() period!: string;
  @Input() graphType!: string;

  
  public barChartType: ChartType = 'line';//טיפוס הגרף גרף של עמודות
//labels-תאריכים בציר הX
//datasets-מחירים בציר הY
  public barChartData = {
    labels: [] as string[],
    datasets: [
      {
        data: [] as number[],
        label: 'מחיר לליטר (₪)',
        backgroundColor: '#42a5f5'
      }
    ]
  };
getChartLabel(type: string) {
    switch (type) {
      case 'גרף עמודות': return 'bar' ;
      case 'גרף קו': return'line' ;
      case 'תרשים עוגה': return 'pie';
      case 'תרשים דונאט': return 'doughnut';
      case 'גרף רדאר': return 'radar';
      case 'גרף קוטבי': return 'polarArea';
      default: return type;
    }
  }
  constructor(private fuelService: FuelService, private cdr: ChangeDetectorRef) {}

  ngOnChanges(): void {


    this.barChartType = this.getChartLabel(this.graphType )as ChartType;
    this.barChartData.labels = [];
    this.barChartData.datasets[0].data = [];

    this.fuelService.getFuelPrices(this.fuelType, this.period,this.graphType).subscribe((data: FuelRecord[]) => {
      const sorted = data.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());//שולף את כל הנתונים התואמים לסינון
      console.log(sorted)
      this.barChartData.labels = sorted.map(d => d.date);//שולף רק את התאריכים
      console.log(this.barChartData.labels)
      this.barChartData.datasets[0].data = sorted.map(d => +d.price);//שולף רק את המחירים
      console.log(this.barChartData.datasets[0].data )
      // מכריח את אנגולר לרנדר את הרכיב מחדש
      this.cdr.detectChanges();
      }); 
     
    }
  }

