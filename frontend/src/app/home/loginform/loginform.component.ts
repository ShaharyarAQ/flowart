import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ApiService } from 'src/services/api.service';

@Component({
  selector: 'app-loginform',
  templateUrl: './loginform.component.html',
  styleUrls: ['./loginform.component.scss']
})
export class LoginformComponent {

  constructor(
    private router: Router,
    private snackBar: MatSnackBar,
    private apiService: ApiService) { }

  async onSubmit(form: any) {
    const response: any = await this.apiService.login(form.value);
    if (response.token) {
      localStorage.setItem("token", response.token);
      localStorage.setItem("userId", response.userId);
      this.snackBar.open('Logged In Successfully');
      if (response.isAdmin === true) {
        localStorage.setItem("username", `Admin - ${response.username}`);
        this.router.navigate(['/admin']);
      } else {
        localStorage.setItem("username", response.username);
        this.router.navigate(['/designs']);
      }
    }
     else {
      this.snackBar.open('Wrong Credentials');
      localStorage.clear();
    }
  }
}

