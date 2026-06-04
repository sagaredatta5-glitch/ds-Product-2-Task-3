import { Injectable } from '@angular/core';
import { IEnumProduct, Iproduct, IRes } from '../model/product';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  productArr :Array<Iproduct> = [
    {
      pName:'Samsung M31',
      Pdetail:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi, quas.',
      pStatus:IEnumProduct.Inprogress,
      pId:'123'
    },
     {
      pName:'Iphone 16',
      Pdetail:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi, quas.',
      pStatus:IEnumProduct.Dispatch,
      pId:'1235'
    },

     {
      pName:'One plus',
      Pdetail:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi, quas.',
      pStatus:IEnumProduct.Delivered,
      pId:'126663'
    },
  ];
  constructor() { }

  fetchdata():Observable<Iproduct[]>{
    return of (this.productArr)
  }


  onaddproduct(prod:Iproduct):Observable<IRes<Iproduct>>{
    this.productArr.unshift(prod)
    return of({
      msg:`Product Added Successfully!!!`,
      data:prod
    })
  }




  onchangerprod(pid:string,pStatus:IEnumProduct):Observable<string>{
    this.productArr.findIndex(t=>{
      if(t.pId===pid){
        t.pStatus=pStatus
      }
    })
    return of(`Product Status Changed!!!`)
  }

  

}
