import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../../shared/models/product.model';
import { interval } from 'rxjs';
@Injectable({
    providedIn: 'root'
})
export class ProductService {
    products = signal<Product[]>([]);
    loading = signal(false);
    categories = signal<string[]>([]);
    private http = inject(HttpClient);
    private api =
        'https://dummyjson.com/products';

    getProducts(
        limit: number,
        skip: number
    ) {

        return this.http.get(
            `${this.api}?limit=${limit}&skip=${skip}`
        );

    }

    getProduct(id: number) {

        return this.http.get(
            `${this.api}/${id}`
        );

    }

    searchProducts(query: string) {

        return this.http.get(
            `${this.api}/search?q=${query}`
        );

    }

    getCategories() {

        return this.http.get<string[]>(
            `${this.api}/category-list`
        );

    }

    getProductsByCategory(
        category: string
    ) {

        return this.http.get(
            `${this.api}/category/${category}`
        );

    }

    addProduct(payload: any) {

        return this.http.post(
            `${this.api}/add`,
            payload
        );

    }

    updateProduct(
        id: number,
        payload: any
    ) {

        return this.http.put(
            `${this.api}/${id}`,
            payload
        );

    }

    deleteProduct(id: number) {

        return this.http.delete(
            `${this.api}/${id}`
        );

    }


    getSortedProducts(
        limit: number,
        skip: number,
        sortBy: string,
        order: string
    ) {

        return this.http.get(
            `${this.api}?limit=${limit}&skip=${skip}&sortBy=${sortBy}&order=${order}`
        );

    }

    startStockUpdates() {

        interval(3000).subscribe(() => {

            const products = [...this.products()];

            if (!products.length) {
                return;
            }

            const randomIndex = Math.floor(
                Math.random() * products.length
            );

            const randomStock = Math.floor(
                Math.random() * 100
            );

            products[randomIndex] = {
                ...products[randomIndex],
                stock: randomStock
            };

            this.products.set(products);

        });

    }

}