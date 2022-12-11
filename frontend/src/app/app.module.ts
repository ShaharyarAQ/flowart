import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule, MAT_SNACK_BAR_DEFAULT_OPTIONS } from '@angular/material/snack-bar';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { LoginformComponent } from './home/loginform/loginform.component';
import { SignupformComponent } from './home/signupform/signupform.component';
import { HomenavComponent } from './home/homenav/homenav.component';
import { AboutComponent } from './home/about/about.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { FooterComponent } from './home/footer/footer.component';
import { DashboardNavbarComponent } from './dashboard/dashboard-navbar/dashboard-navbar.component';
import { DrawingboardComponent } from './dashboard/drawingboard/drawingboard.component';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { AdminNavbarComponent } from './admin-dashboard/admin-navbar/admin-navbar.component';
import { AddComponent } from './admin-dashboard/add/add.component';
import { DesignsComponent } from './dashboard/designs/designs.component';
import { AdminSettingsComponent } from './admin-dashboard/admin-settings/admin-settings.component';
import { UserSettingsComponent } from './dashboard/user-settings/user-settings.component';
import { ApiService } from 'src/services/api.service';
import { ContactComponent } from './home/contact/contact.component';


const appRoutes: Routes = [
  { path: '', redirectTo: 'homepage', pathMatch: 'full' },
  { path: 'homepage', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'login', component: LoginformComponent },
  { path: 'signup', component: SignupformComponent },

  //User Routes
  { path: 'dashboard', component: DashboardComponent },
  { path: 'designs', component: DesignsComponent },

  //Admin Routes
  { path: 'admin', component: AdminDashboardComponent },
];



@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    LoginformComponent,
    SignupformComponent,
    HomenavComponent,
    AboutComponent,
    DashboardComponent,
    FooterComponent,
    DashboardNavbarComponent,
    DrawingboardComponent,
    AdminDashboardComponent,
    AdminNavbarComponent,
    AddComponent,
    DesignsComponent,
    AdminSettingsComponent,
    UserSettingsComponent,
    ContactComponent,
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    RouterModule.forRoot(appRoutes),
    BrowserAnimationsModule,
    MatDialogModule,
    MatSnackBarModule
  ],
  providers: [
    ApiService,
    {
      provide: MAT_SNACK_BAR_DEFAULT_OPTIONS, useValue: {
        duration: 2500, 
        verticalPosition: 'top',
        horizontalPosition: 'center',
        panelClass: ["snackbar"],
      }
    },
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
