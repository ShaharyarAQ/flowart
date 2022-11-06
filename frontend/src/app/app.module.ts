import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { RouteService } from './services/routes.service';
import { HomeComponent } from './home/home.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { LoginformComponent } from './home/loginform/loginform.component';
import { SignupformComponent } from './home/signupform/signupform.component';
import { HomenavComponent } from './home/homenav/homenav.component';
import { AboutComponent } from './home/about/about.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { FooterComponent } from './home/footer/footer.component';
import { SidenavComponent } from './dashboard/sidenav/sidenav.component';
import { DashboardNavbarComponent } from './dashboard/dashboard-navbar/dashboard-navbar.component';
import { CanvasComponent } from './dashboard/canvas/canvas.component';


const appRoutes: Routes = [
  {path: '', redirectTo:'homepage', pathMatch: 'full'},
  {path: 'homepage', component: HomeComponent},
  {path: 'about', component: AboutComponent},
  {path: 'login', component: LoginformComponent},
  {path: 'signup', component: SignupformComponent},
  {path: 'dashboard', component: DashboardComponent},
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
    SidenavComponent,
    DashboardNavbarComponent,
    CanvasComponent,
    ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    RouterModule.forRoot(appRoutes),
    BrowserAnimationsModule,
  ],
  providers: [RouteService],
  bootstrap: [AppComponent]
})
export class AppModule { }
