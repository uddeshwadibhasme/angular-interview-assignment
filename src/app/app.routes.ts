import { Routes } from '@angular/router';
import { LoginComponent } from './core/auth/login/login.component';
import { DashboardComponent } from './admin/dashboard/dashboard.component';
import { authGuard } from './core/auth/auth.guard';
import { adminGuard } from './core/auth/admin.guard';
import { ProductsComponent } from './admin/products/products.component';
import { ShopDashboardComponent } from './shop/shop-dashboard/shop-dashboard.component';
import { ProductFormComponent } from './admin/product-form/product-form.component';
import { OrdersComponent } from './admin/orders/orders.component';
import { AnalyticsComponent } from './admin/analytics/analytics.component';
import { productResolver } from './shop/resolvers/product.resolver';
export const routes: Routes = [
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },

    {
        path: 'login',
        component: LoginComponent
    },

    {
        path: 'admin',
        component: DashboardComponent,
        canActivate: [
            authGuard,
            adminGuard
        ]
    },
    {
        path: 'admin/products',
        component: ProductsComponent,
        canActivate: [
            authGuard,
            adminGuard
        ]
    },
    {
        path: 'admin/products/add',
        component: ProductFormComponent,
        canActivate: [
            authGuard,
            adminGuard
        ]
    },
    {
        path: 'admin/products/edit/:id',
        component: ProductFormComponent,
        canActivate: [
            authGuard,
            adminGuard
        ]
    },
    {
        path: 'admin/orders',
        component: OrdersComponent,
        canActivate: [
            authGuard,
            adminGuard
        ]
    },

    {
        path: 'admin/analytics',
        component: AnalyticsComponent,
        canActivate: [authGuard, adminGuard]
    },
    {
        path: 'shop',
        children: [
            {
                path: '',
                loadComponent: () =>
                    import('./shop/pages/shop-home/shop-home.component')
                        .then(m => m.ShopHomeComponent)
            },
            {
                path: 'products/:id',
                loadComponent: () =>
                    import('./shop/pages/product-detail/product-detail.component')
                        .then(m => m.ProductDetailComponent),
                resolve: {
                    product: productResolver
                }
            }
        ]
    },

    {
        path: 'shop/cart',
        loadComponent: () =>
            import('./shop/pages/cart/cart.component')
                .then(m => m.CartComponent),
        canActivate: [authGuard]
    },

    {
        path: 'shop/checkout',
        loadComponent: () =>
            import('./shop/pages/checkout/checkout.component')
                .then(m => m.CheckoutComponent),
        canActivate: [authGuard],
        children: [
            {
                path: '',
                redirectTo: 'step/1',
                pathMatch: 'full'
            },
            {
                path: 'step/1',
                loadComponent: () =>
                    import('./shop/pages/checkout/step1/step1.component')
                        .then(m => m.Step1Component)
            },
            {
                path: 'step/2',
                loadComponent: () =>
                    import('./shop/pages/checkout/step2/step2.component')
                        .then(m => m.Step2Component)
            },
            {
                path: 'step/3',
                loadComponent: () =>
                    import('./shop/pages/checkout/step3/step3.component')
                        .then(m => m.Step3Component)
            }
        ]
    },
    {
        path: 'shop/order-success',
        loadComponent: () =>
            import('./shop/pages/order-success/order-success.component')
                .then(m => m.OrderSuccessComponent),
        canActivate: [authGuard]
    }

];