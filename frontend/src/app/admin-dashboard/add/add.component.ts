import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NgForm} from '@angular/forms';
import { Router } from '@angular/router';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-add',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss']
})
export class AddComponent implements OnInit {

  constructor(private http:HttpClient, private router: Router, private dialogRef: MatDialogRef<AddComponent>) { }

  ngOnInit(): void {
  }

  onSubmit(form: any){
    this.http.post('http://localhost:3000/createUser', form.value).subscribe((form: any) => {
      this.dialogRef.close(true);
    });
}
}
