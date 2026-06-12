import { Component, OnInit, inject } from '@angular/core';
import { ProductService } from '../../core/services/product.service';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-products',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './products.component.html',
})
export class ProductsComponent implements OnInit {

  productService = inject(ProductService);
  searchControl = new FormControl('');
  selectedCategory = '';
  currentPage = 1;
  pageSize = 10;
  totalProducts = 0;
  sortBy = 'title';
  sortOrder = 'asc';

  ngOnInit(): void {
    this.loadProducts();
    this.loadCategories();
     this.productService.startStockUpdates();
    this.searchControl.valueChanges
      .pipe(
        debounceTime(500),
        distinctUntilChanged()
      )
      .subscribe(value => {

        if (!value) {
          this.loadProducts();
          return;
        }

        this.productService
          .searchProducts(value)
          .subscribe((res: any) => {

            this.productService.products.set(
              res.products
            );

          });

      });
  }

  loadProducts() {

    const skip =
      (this.currentPage - 1) * this.pageSize;

    this.productService.loading.set(true);

    this.productService
      .getSortedProducts(
        this.pageSize,
        skip,
        this.sortBy,
        this.sortOrder
      )
      .subscribe({
        next: (res: any) => {

          this.productService.products.set(
            res.products
          );

          this.totalProducts = res.total;

          this.productService.loading.set(false);

        },
        error: () => {

          this.productService.loading.set(false);

        }
      });
  }

  loadCategories() {

    this.productService
      .getCategories()
      .subscribe((res: any) => {

        this.productService.categories.set(res);

      });

  }

  onCategoryChange(event: Event) {

    const category =
      (event.target as HTMLSelectElement).value;

    this.selectedCategory = category;

    if (!category) {

      this.loadProducts();

      return;
    }

    this.productService
      .getProductsByCategory(category)
      .subscribe((res: any) => {

        this.productService.products.set(
          res.products
        );

      });

  }


  previousPage() {

    if (this.currentPage === 1) {
      return;
    }

    this.currentPage--;

    this.loadProducts();
  }

  nextPage() {

    const totalPages =
      Math.ceil(
        this.totalProducts /
        this.pageSize
      );

    if (
      this.currentPage >= totalPages
    ) {
      return;
    }

    this.currentPage++;

    this.loadProducts();
  }

  sort(column: string) {

    if (this.sortBy === column) {

      this.sortOrder =
        this.sortOrder === 'asc'
          ? 'desc'
          : 'asc';

    } else {

      this.sortBy = column;
      this.sortOrder = 'asc';

    }

    this.loadProducts();
  }

  deleteProduct(product: any) {

    const currentProducts =
      this.productService.products();


    this.productService.products.set(
      currentProducts.filter(
        p => p.id !== product.id
      )
    );

    this.productService
      .deleteProduct(product.id)
      .subscribe({
        next: () => {

          console.log(
            'Product Deleted'
          );

        },

        error: () => {


          this.productService.products.set(
            currentProducts
          );

          alert(
            'Delete failed'
          );

        }
      });

  }

}