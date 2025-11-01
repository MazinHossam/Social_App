import { Component, inject } from '@angular/core';
import { UsersService } from '../../core/services/users/users.service';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators, ɵInternalFormsSharedModule } from '@angular/forms';
import { FlowService } from '../../core/services/flowbite/flow.service';
import { initFlowbite } from 'flowbite';
import { Router } from '@angular/router';


@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
private readonly usersService=inject(UsersService)
private readonly flowbiteService=inject(FlowService)
private readonly router=inject(Router)
 //text area data binding
ngOnInit():void {
   this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });

}
register: FormGroup=new FormGroup({
  name:new FormControl(null,[Validators.required ,Validators.minLength(3),Validators.maxLength(30)]),
  email:new FormControl(null,[Validators.required,Validators.email]),
  password:new FormControl(null,[Validators.required,Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]),
  rePassword:new FormControl(null,[Validators.required,Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]),
  dateOfBirth:new FormControl(null,[Validators.required]),
  gender:new FormControl(null,[Validators.required]),

},this.confirmpasswordValidator)

confirmpasswordValidator(register:AbstractControl){
const password =register.get('password')?.value
const repassword =register.get('rePassword')?.value
if(password === repassword){
  return null
}else{
  return {mismatch:true}
}

}

isLoading:boolean=false;
sucssessmsg:string='';
errorMsg:string='';
submitform() {
   console.log(this.register.value);
if(this.register.valid){
      this.isLoading=true;
  this.usersService.signup(this.register.value).subscribe({
  next:(res)=>{
    console.log(res);
    console.log(this.register.value);
  this.isLoading=false;
  this.sucssessmsg=res.message;
  this.errorMsg='';
setTimeout(() => {
  this.router.navigate(['/login']) ;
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
}else{this.register.markAllAsTouched()}
}

}
