import { Component, inject } from '@angular/core';
import { UsersService } from '../../core/services/users/users.service';
import { FlowService } from '../../core/services/flowbite/flow.service';
import { Router, RouterLink } from '@angular/router';
import { initFlowbite } from 'flowbite';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})

export class LoginComponent {
private readonly usersService=inject(UsersService)
private readonly flowbiteService=inject(FlowService)
private readonly router=inject(Router)
 //text area data binding
ngOnInit():void {
   this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });

}
Loginform: FormGroup=new FormGroup({

  email:new FormControl(null,[Validators.required,Validators.email]),
  password:new FormControl(null,[Validators.required,Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]),
 
})



isLoading:boolean=false;
sucssessmsg:string='';
errorMsg:string='';
submitform() {
   console.log(this.Loginform.value);
if(this.Loginform.valid){
      this.isLoading=true;
  this.usersService.signin(this.Loginform.value).subscribe({
  next:(res)=>{
    console.log(res.token);
    console.log(this.Loginform.value);
  this.isLoading=false;
  this.sucssessmsg=res.message;
  this.errorMsg='';


  localStorage.setItem('Token',res.token);
    this.usersService.getuserdata();
setTimeout(() => {
  this.router.navigate(['/timeline']) ;
},2000)





  },
  error:(error)=>{
    console.log(error.error.error);
      this.isLoading=false;
    this.errorMsg=error.error.error;
    ;
    this.sucssessmsg='';
  }
})
}else{this.Loginform.markAllAsTouched()}
}

}
