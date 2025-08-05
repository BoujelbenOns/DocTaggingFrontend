import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-create-user',
  templateUrl: './create-user.component.html',
  styleUrls: ['./create-user.component.css']
})
export class CreateUserComponent implements OnInit {
  @Output() close = new EventEmitter<void>();
  @Output() created = new EventEmitter<void>();

  user = {
    username: '',
    email: '',
    phone: '',
    password: '',
    domaine: '',
    permissions: [
      {
        domaine: '',
        actions: [] as string[]
      }
    ]
  };

  availableDomaines: any[] = [];
  availableActions: any[] = [];

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.userService.getDomaines().subscribe({
      next: (domaines) => {
        this.availableDomaines = domaines.map(d => d.name);
      },
      error: (err) => {
        console.error("Erreur chargement domaines", err);
      }
    });

    this.userService.getActions().subscribe({
      next: (actions) => {
        this.availableActions = actions.map(a => a.name);
      },
      error: (err) => {
        console.error("Erreur chargement actions", err);
      }
    });
  }

  addPermission() {
    this.user.permissions.push({ domaine: '', actions: [] });
  }

  removePermission(index: number) {
    this.user.permissions.splice(index, 1);
  }

  onActionChange(event: Event, action: string, permIndex: number) {
    const input = event.target as HTMLInputElement;
    const checked = input.checked;
    const actions = this.user.permissions[permIndex].actions;

    if (checked) {
      if (!actions.includes(action)) {
        actions.push(action);
      }
    } else {
      const index = actions.indexOf(action);
      if (index > -1) {
        actions.splice(index, 1);
      }
    }
  }

  createUser() {
    this.userService.createUser(this.user).subscribe({
      next: () => {
        alert('Utilisateur créé avec succès');
        this.created.emit(); // informer le parent
      },
      error: (err) => {
        console.error(err);
        alert('Erreur : ' + (err.error || 'Création échouée'));
      }
    });
  }
}
