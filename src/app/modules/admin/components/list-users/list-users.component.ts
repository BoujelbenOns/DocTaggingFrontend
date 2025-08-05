import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-list-users',
  templateUrl: './list-users.component.html',
  styleUrls: ['./list-users.component.css']
})
export class ListUsersComponent implements OnInit {
  users: any[] = [];
  showCreateUserModal = false;
  showEditUserModal = false;
  editingUser: string | null = null;

  constructor(private userService: UserService, private router: Router) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.userService.getAllUsers().subscribe({
      next: (data) => this.users = data,
      error: (err) => console.error('Erreur chargement des utilisateurs:', err)
    });
  }

  deleteUser(id: number): void {
    if (confirm('Confirmer la suppression de cet utilisateur ?')) {
      this.userService.deleteUser(id).subscribe({
        next: () => this.loadUsers(),
        error: (err) => console.error('Erreur suppression utilisateur :', err)
      });
    }
  }

  openCreateUserModal(): void {
    this.showCreateUserModal = true;
  }

  closeCreateUserModal(): void {
    this.showCreateUserModal = false;
  }

  onUserCreated(): void {
    this.closeCreateUserModal();
    this.loadUsers();
  }

  openEditUserModal(user: any): void {
    this.editingUser = user.username;
    this.showEditUserModal = true;
  }

  closeEditUserModal(): void {
    this.editingUser = null;
    this.showEditUserModal = false;
    this.loadUsers();
  }
}
