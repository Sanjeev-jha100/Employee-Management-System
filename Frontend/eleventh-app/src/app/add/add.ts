import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Service } from '../service';
import { Router } from '@angular/router';
import { user } from '../models';

@Component({
  selector: 'app-add',
  imports: [ReactiveFormsModule],
  templateUrl: './add.html',
  styleUrl: './add.css',
})
export class Add {

  private userservice=inject(Service);
  private fb=inject(FormBuilder);
  private router=inject(Router)

  userform=this.fb.group({
    name:['',Validators.required],
    age:['',Validators.required],
    email:['',Validators.required]

  })
  adddata(){
    if(this.userform.valid){
      const payload:user = {
        name:this.userform.value.name!,
        age:Number(this.userform.value.age),
        email:this.userform.value.email!,
      }
      
      this.userservice.addEmployee(payload).subscribe(()=>{
        this.router.navigate(['/'])
      })
    }
    
   
     
   
  
}}
