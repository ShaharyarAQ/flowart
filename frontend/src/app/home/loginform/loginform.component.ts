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
    if (form.value.username === 'admin') {
      if (form.value.password === 'admin123') {
        this.snackBar.open('Logged In Successfully');
        this.router.navigate(['/admin']);
      }
      else {
        this.snackBar.open('Wrong Password');
      }
    }
    else {
      const response: any = await this.apiService.login(form.value);
      if (response.token) {
        localStorage.setItem("token", response.token);
        localStorage.setItem("username", response.username);
        localStorage.setItem("userId", response.userId);
        this.snackBar.open('Logged In Successfully');
        this.router.navigate(['/designs']);
      } else {
        localStorage.clear();
      }
    }
  }
}
