import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SharedService {

  constructor() { }
    usersignal=signal({})
    setSignal(param:any){
      this.usersignal.set(param)
    }
    getusersignal(){
      return this.usersignal
    }
}
