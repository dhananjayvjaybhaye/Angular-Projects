import { Component } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css'
})
export class Counter {

  count:number = 0;

  // handleIncrement()
  // {
  //   this.count = this.count + 1;
  // }

  // handleDecrement()
  // {
  //   this.count = this.count - 1;
  // }

  // handleReset()
  // {
  //   this.count = 0;
  // }

  handleCounter(value:string)
  {
    if(value=='plus')
    {
      this.count = this.count + 1;
    }
    else if(value=='minus')
    {
      if(this.count == 0)
      {
        this.count = 0;
      }
      else
      {
        this.count = this.count - 1;
      }
    }
    else if(value=='reset')
    {
      this.count = 0;
    }
  }
}
