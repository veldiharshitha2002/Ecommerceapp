import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';


export const routes: Routes = [

  { path: '', loadComponent: () => import('./components/landing/landing.component').then(m => m.LandingComponent) },

  { path: 'login', loadComponent: () => import('./components/login/login.component').then(m => m.LoginComponent) },

  { path: 'register', loadComponent: () => import('./components/register/register.component').then(m => m.RegisterComponent) },

  { path: 'forgot-password', component: ForgotPasswordComponent },

  // ================= ADMIN =================
  {
    path: 'admin',
    canActivate: [authGuard],
    children: [
      {
        path: '',
        loadComponent: () => import('./admin/admin-dashboard/admin-dashboard.component')
          .then(m => m.AdminDashboardComponent)
      },
      {
        path: 'add-product',
        loadComponent: () => import('./admin/add-product/add-product.component')
          .then(m => m.AddProductComponent)
      },
      {
        path: 'products',
        loadComponent: () => import('./admin/view-products/view-products.component')
          .then(m => m.ViewProductsComponent)
      },
      {
        path: 'users',
        loadComponent: () => import('./admin/users/users.component')
          .then(m => m.UsersComponent)
      },
      {
        path: 'orders',
        loadComponent: () => import('./admin/orders/orders.component')
          .then(m => m.OrdersComponent)
      }
    ]
  },

  // ================= USER =================
  {
    path: 'user',
    canActivate: [authGuard],
    children: [
      {
        path: 'products',
        loadComponent: () => import('./user/product-list/product-list.component')
          .then(m => m.ProductListComponent)
      },
      {
        path: 'cart',
        loadComponent: () => import('./user/cart/cart.component')
          .then(m => m.CartComponent)
      },

      
{
  path: 'orders',
  loadComponent: () => import('./user/orders/orders.component')
    .then(m => m.OrdersComponent)
},

      
    ]
  },

  // redirect
  { path: '**', redirectTo: 'login' }

];

