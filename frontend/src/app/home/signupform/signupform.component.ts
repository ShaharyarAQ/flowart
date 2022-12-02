import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from 'src/services/api.service';

@Component({
  selector: 'app-signupform',
  templateUrl: './signupform.component.html',
  styleUrls: ['./signupform.component.scss']
})
export class SignupformComponent {

  constructor(
    private router: Router,
    private apiService: ApiService,
  ) { }

  async onSubmit(form: any) {
    const data = await this.apiService.signup(form.value);
    // TODO: error handling
    this.router.navigate(["login"]);
  }
}
