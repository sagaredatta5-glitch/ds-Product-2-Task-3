import { Component, OnInit } from '@angular/core';
import { IEnumProduct, Iproduct } from '../../model/product';
import { ProductService } from '../../service/product.service';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {

  productarry:Array<Iproduct>=[]
  All = IEnumProduct
  constructor(private _productservi:ProductService,private _snackbar:SnackbarService) { }

  ngOnInit(): void {
    this._productservi.fetchdata()
    .subscribe(res=>{
      this.productarry=res
    })

  }
  onclick(pid:string,pStatus:IEnumProduct){
this._productservi.onchangerprod(pid,pStatus)
.subscribe(res=>{
  this._snackbar.opensnackbar(res)
})
  }

}
