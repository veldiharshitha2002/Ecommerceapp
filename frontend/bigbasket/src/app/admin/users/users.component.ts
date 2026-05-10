import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {

  users: any[] = [];
  selectedUser: any = null;

  // ✅ pagination
  currentPage: number = 1;
  itemsPerPage: number = 10;

  constructor(
    private http: HttpClient,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit() {
    this.loadUsers();
  }

  // ✅ LOAD USERS
  loadUsers() {
    this.http.get<any[]>('http://localhost:8085/api/admin/users')
      .subscribe({
        next: (res) => {
          this.users = res;
        },
        error: () => {
          this.toastr.error("Failed to load users ❌");
        }
      });
  }

  // ✅ DELETE USER
  deleteUser(id: number) {
    if (!confirm("Are you sure you want to delete this user?")) return;

    this.http.delete(`http://localhost:8085/api/admin/users/${id}`)
      .subscribe({
        next: () => {
          this.toastr.success('User deleted 🗑');
          this.loadUsers();
        },
        error: () => {
          this.toastr.error('Delete failed ❌');
        }
      });
  }

  // ✅ BACK BUTTON
  goToAdminDashboard() {
    this.router.navigate(['/admin']);
  }

  // ✅ PAGINATION LOGIC
  get paginatedUsers() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.users.slice(start, start + this.itemsPerPage);
  }

  get totalPages() {
    return Math.ceil(this.users.length / this.itemsPerPage);
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  get pages() {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  goToPage(page: number) {
    this.currentPage = page;
  }

  // ✅ SELECT USER FOR EDIT
  selectUser(user: any) {
    this.selectedUser = { ...user };
  }

  // ✅ UPDATE USER
  updateUser() {

    if (!this.selectedUser.name || !this.selectedUser.email) {
      this.toastr.warning("Please fill all fields ⚠️");
      return;
    }

    this.http.put(
      `http://localhost:8085/api/admin/users/${this.selectedUser.id}`,
      this.selectedUser
    ).subscribe({
      next: () => {
        this.toastr.success('User updated successfully 🎉');
        this.selectedUser = null;
        this.loadUsers();
      },
      error: () => {
        this.toastr.error('Update failed ❌');
      }
    });
  }

  // ✅ CANCEL EDIT
  cancelEdit() {
    this.selectedUser = null;
  }
}