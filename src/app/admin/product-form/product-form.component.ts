import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { ProductService } from '../../core/services/product.service';
import { ActivatedRoute, Router } from '@angular/router';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [ReactiveFormsModule,RouterLink],
  templateUrl: './product-form.component.html'
})
export class ProductFormComponent {
  productService = inject(ProductService);
  fb = inject(FormBuilder);
  route = inject(ActivatedRoute);
  productId: number | null = null;
  router = inject(Router);
  
  form = this.fb.group({
    title: ['', Validators.required],
    category: ['', Validators.required],
    price: [0, Validators.required],
    stock: [0, Validators.required]
  });

  ngOnInit() {

    this.productId =
      Number(
        this.route.snapshot.paramMap.get('id')
      );

    if (this.productId) {

      this.loadProduct();

    }

  }

  loadProduct() {

    this.productService
      .getProduct(this.productId!)
      .subscribe((product: any) => {

        this.form.patchValue({

          title: product.title,
          category: product.category,
          price: product.price,
          stock: product.stock

        });

      });

  }

  save() {

    if (this.form.invalid) {
      return;
    }

    const payload = this.form.value;

    if (this.productId) {

      this.productService
        .updateProduct(
          this.productId,
          payload
        )
        .subscribe(res => {

          console.log(
            'Product Updated',
            res
          );

          this.router.navigate(['/admin/products']);

        });

    } else {

      this.productService
        .addProduct(payload)
        .subscribe(res => {

          console.log(
            'Product Added',
            res
          );

          this.router.navigate(['/admin/products']);

        });

    }

  }

}