import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminComponent } from './admin.component';
import { CreateUserComponent } from './components/create-user/create-user.component';
import { ListUsersComponent } from './components/list-users/list-users.component';
import { AdminHomeComponent } from './components/admin-home/admin-home.component';

const routes: Routes = [
  { path: '', component: AdminComponent },
  { path: 'create-user', component: CreateUserComponent },
  { path: 'list-users', component: ListUsersComponent },
  { path: 'list-users', component: ListUsersComponent },
  { path: 'admin-home', component: AdminHomeComponent }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
