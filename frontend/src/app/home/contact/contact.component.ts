import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from 'src/services/api.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent implements OnInit {

  constructor(
    private router: Router,
    private apiService: ApiService,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit(): void {
  }

  async onSubmit(form: any) {
    const data = await this.apiService.sendQuery(form.value);
    console.log(data);
    this.snackBar.open('We Recieved your Query');
    this.router.navigate(["homepage"]);
  }

}
