import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { IEnumProduct, Iproduct } from '../../model/product';
import { ProductService } from '../../service/product.service';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {


  @ViewChild('pform') pform!:NgForm
  constructor(private _productservic:ProductService,private _snackbar:SnackbarService) { }

  ngOnInit(): void {
  }

  onsubmit(){
if(this.pform.valid){
  let newprodu:Iproduct={
    ...this.pform.value,
    pId:Date.now().toString(),
    pStatus:IEnumProduct.Inprogress
  }
  this._productservic.onaddproduct(newprodu)
  .subscribe(res=>{
    this._snackbar.opensnackbar(res.msg)
    this.pform.reset()
  })
}
  }

}
