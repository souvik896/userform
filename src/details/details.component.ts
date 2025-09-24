import { Component,inject} from '@angular/core';
import { SharedService } from '../shared/shared.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class DetailsComponent {
   sharedservice=inject(SharedService)
   route=inject(Router)
   userdata:any
   constructor(){
    this.userdata=this.sharedservice.getusersignal()
    console.log(this.userdata())
   }
   onNavigate()
   {
     this.route.navigate(['/user'])
   }
}
