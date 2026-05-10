import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr'; // ✅ ADD

@Component({
  selector: 'app-view-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './view-products.component.html'
})
export class ViewProductsComponent implements OnInit {

  products: any[] = [];

  selectedProduct: any = null;
  editFile!: File;
  previewUrl: any = null;

  constructor(
    private product: ProductService,
    private router: Router,
    private toastr: ToastrService   // ✅ ADD
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  // ✅ LOAD PRODUCTS
  loadProducts() {
    this.product.getAllProductsAdmin().subscribe({
      next: (res: any[]) => {
        this.products = res;
      },
      error: (err) => {
        console.error(err);
        this.toastr.error("Failed to load products ❌");
      }
    });
  }

  // ✅ EDIT
  edit(p: any) {
    this.selectedProduct = { ...p };
  }

  // ✅ DELETE
  delete(id: number) {
    this.product.deleteProduct(id).subscribe({
      next: () => {
        this.toastr.success("Product deleted 🗑️");
        this.loadProducts();
      },
      error: () => {
        this.toastr.error("Delete failed ❌");
      }
    });
  }

  // ✅ FILE SELECT
  onEditFileSelect(event: any) {
    this.editFile = event.target.files[0];

    const reader = new FileReader();
    reader.onload = () => {
      this.previewUrl = reader.result;
    };
    reader.readAsDataURL(this.editFile);
  }

  // ✅ UPDATE
  update() {

    if (!this.selectedProduct.name || !this.selectedProduct.price) {
      this.toastr.warning("Please fill all required fields ⚠️");
      return;
    }

    const formData = new FormData();

    formData.append('name', this.selectedProduct.name);
    formData.append('description', this.selectedProduct.description);
    formData.append('price', this.selectedProduct.price.toString());
    formData.append('category', this.selectedProduct.category);

    if (this.editFile) {
      formData.append('file', this.editFile);
    } else {
      formData.append('fileName', this.selectedProduct.imageUrl);
    }

    this.product.updateProductWithImage(this.selectedProduct.id, formData)
      .subscribe({
        next: () => {
          this.toastr.success("Product updated successfully ✅");
          this.selectedProduct = null;
          this.previewUrl = null;
          this.loadProducts();
        },
        error: () => {
          this.toastr.error("Update failed ❌");
        }
      });
  }

  // ✅ BACK BUTTON
  goToAdminDashboard() {
    this.router.navigate(['/admin']);
  }
}