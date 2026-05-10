import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-add-product',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-product.component.html',
  styleUrls: ['./add-product.component.css']

})
export class AddProductComponent {

  name = '';
  description = '';
  price = 0;
  category = '';

  selectedFile!: File;   // ✅ ADD THIS

  message = '';

  constructor(private product: ProductService,private router: Router ) {}

  // ✅ NEW METHOD (VERY IMPORTANT)
onFileSelect(event: any) {
  const file = event.target.files[0];

  if (file) {
    this.selectedFile = file;
    console.log("Selected File:", file); // ✅ DEBUG
  } else {
    alert("No file selected");
  }
}

  // ✅ UPDATED METHOD
 add() {

  // ✅ VALIDATION FIRST
  if (!this.name || !this.description || !this.category) {
    alert("Please fill all fields");
    return;
  }

  if (!this.selectedFile) {
    alert("Please select an image");
    return;
  }

  const formData = new FormData();

  formData.append('name', this.name);
  formData.append('description', this.description);
  formData.append('price', this.price.toString());
  formData.append('category', this.category);
  formData.append('file', this.selectedFile);

  console.log("FILE:", this.selectedFile); // ✅ DEBUG

  this.product.addProduct(formData).subscribe({
    next: () => {
      this.message = "Product Added Successfully";
      alert("✅ Product Added");
    },
    error: (err) => {
      console.error("❌ ERROR:", err);
      alert("❌ Failed to add product");
    }
  });
}

  goToAdminDashboard() {
  this.router.navigate(['/admin']);
}
  

}