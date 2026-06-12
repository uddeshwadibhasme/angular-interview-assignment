import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { ProductService } from '../../core/services/product.service';

export const productResolver: ResolveFn<any> = (route) => {

  const id = Number(route.paramMap.get('id'));

  return inject(ProductService).getProduct(id);

};