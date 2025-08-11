import { Component, OnInit } from '@angular/core';
import { from, interval, of, timer } from 'rxjs';

@Component({
  selector: 'app-test',
  imports: [],
  templateUrl: './test.html',
  styleUrl: './test.css'
})
export class Test implements OnInit {
  //create obs with RXJS (from, of, interval)


  /*
  from
  1-one param
  2-iteratable >> array, string, map, set, promise
  */
  x=from(['gamal', 'ahmed', 'mohamed','ali', 'sayed', 'mohsen', 'mohamed', 'sayed', 'mohsen', 'mohamed', 'sayed', 'mohsen']);

  /*
  of
  1-any number param
  2-any type of data >> string, number, object, array
  */
  y=of('gamal', 'ahmed', 'mohamed', 'ali', 'sayed', 'mohsen', 1, 2, 3, {name: 'gamal'}, [1, 2, 3]);

  /*
  interval
  1-interval(period)
  2-data type values emit >> numbers
  */
  w=interval(1000);

  /*
  timer
  1-timer(delay, period)
  2-data type values emit >> numbers
  */
  z=timer(2000, 1000);



ngOnInit(): void {
  // Subscribe to the first observable(from)
  this.x.subscribe({
    next: res => {
      console.log(res);
    },
    error: err => {
      console.error('Error:', err);
    },
    complete: () => {
      console.log('Completed');
    }
  })
  console.log('--------------------------------------------');

  // Subscribe to the second observable(of)
  this.y.subscribe({
    next: res => {
      console.log(res);
    },
    error: err => {
      console.error('Error:', err);
    },
    complete: () => {
      console.log('Completed');
    }
  });
  console.log('--------------------------------------------');
  // Subscribe to the third observable(interval)

  // this.w.subscribe({
  //   next: res => {
  //     console.log(res);
  //   },
  //   error: err => {
  //     console.error('Error:', err);
  //   },
  //   complete: () => {
  //     console.log('Completed');
  //   }
  // });
  console.log('--------------------------------------------');
  // Subscribe to the fourth observable(timer)
  // this.z.subscribe({
  //   next: res => {
  //     console.log(res);
  //   },
  //   error: err => {
  //     console.error('Error:', err);
  //   },
  //   complete: () => {
  //     console.log('Completed');
  //   }
  // });
  
}

}

