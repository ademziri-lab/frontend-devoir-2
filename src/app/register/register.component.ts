import { Component, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms'; 
import { User } from '../model/user.model';
import { AuthService } from '../services/auth.service';


@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, RouterLink], 

  templateUrl: './register.component.html',
  
})
export class RegisterComponent implements OnInit { 
  
 public user = new User(); 
 confirmPassword?:string; 
 myForm!: FormGroup; 
 err: any;
loading: any;
  
 constructor(private formBuilder: FormBuilder, private authService : AuthService, private router:Router) { } 
 
 ngOnInit(): void { 
  this.myForm = this.formBuilder.group({ 
    
    username : ['', [Validators.required]], 
    email : ['', [Validators.required, Validators.email]], 
    password : ['', [Validators.required, Validators.minLength(6)]], 
    confirmPassword : ['', [Validators.required]] 
 } ); 
 
 } 
 
onRegister() 
{ 
  console.log(this.user);
 this.authService.registerUser(this.user).subscribe({ 
   next:(res)=>{ 
     this. authService.setRegistredUser(this.user); 
 alert("veillez confirmer votre email"); 
 this.router.navigate(["/verifEmail"]);

    
   }, 
   error:(err:any)=>{ 
     if(err.status=400){ 
       this.err= err.error.message; 
 
     } 
   } 
 } 
 ) 
}
}
