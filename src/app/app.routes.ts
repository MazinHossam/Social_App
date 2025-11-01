import { Routes } from '@angular/router';
import { TimeLineComponent } from './pages/time-line/time-line.component';
import { RegisterComponent } from './pages/register/register.component';
import { LoginComponent } from './pages/login/login.component';
import { ForgetPassComponent } from './pages/forget-pass/forget-pass.component';
import { NotfoundComponent } from './pages/notfound/notfound.component';
import { mygurdGuard } from './core/guards/mygurd.guard';
import { AppComponent } from './app.component';

export const routes: Routes  = [
    {path:"", redirectTo:"timeline", pathMatch:"full"},
   {path:"timeline", component:TimeLineComponent ,canActivate :[mygurdGuard], title:"Time Line" ,},
   {path:"register", component:RegisterComponent , title:"Register"},
   {path:"login", component:LoginComponent , title:"login"},
   {path:"forget-pass", component:ForgetPassComponent , title:"forget-pass"},
   {path:"**", component:NotfoundComponent , title:"not found"},
   
];
