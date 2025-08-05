import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-edit-user',
  templateUrl: './edit-user.component.html',
  styleUrls: ['./edit-user.component.css']
})
export class EditUserComponent implements OnInit {
  @Input() username: string = '';
  @Output() close = new EventEmitter<void>();

  user: any = {
    username: '',
    email: '',
    phone: '',
    permissions: []
  };

  availableDomaines: string[] = [];
  availableActions: string[] = [];

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.userService.getDomaines().subscribe(res => this.availableDomaines = res.map(d => d.name));
    this.userService.getActions().subscribe(res => this.availableActions = res.map(a => a.name));

    this.userService.getUserDetails(this.username).subscribe({
      next: (data) => this.user = data,
      error: (err) => console.error("Erreur récupération utilisateur :", err)
    });
  }

  onActionChange(event: any, action: string, index: number) {
    const checked = event.target.checked;
    const actions = this.user.permissions[index].actions;

    if (checked && !actions.includes(action)) actions.push(action);
    else if (!checked) {
      const i = actions.indexOf(action);
      if (i !== -1) actions.splice(i, 1);
    }
  }

  updateUser() {
    this.userService.updateUser(this.user.id, this.user).subscribe({
      next: () => {
        alert('Utilisateur mis à jour avec succès');
        this.close.emit(); // fermeture modale
      },
      error: (err) => {
        console.error(err);
        alert('Erreur : ' + (err.error || 'Mise à jour échouée'));
      }
    });
  }

  addPermission() {
    this.user.permissions.push({ domaine: '', actions: [] });
  }

  removePermission(index: number) {
    this.user.permissions.splice(index, 1);
  }
}
