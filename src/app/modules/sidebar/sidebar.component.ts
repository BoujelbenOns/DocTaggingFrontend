import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent  implements OnInit {
  role: string | null = null;
  username: string | null = null;
  @Output() close = new EventEmitter<void>();

  constructor(private authService: AuthService, private router: Router) {}

   ngOnInit(): void {
    this.role = this.authService.getRole();
    this.username = this.authService.getUsername();
  }


  logout() {
    this.authService.logout();
  }

}
