import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Service } from '../service';
import { user } from '../models';

@Component({
  selector: 'app-edit',
  imports: [ReactiveFormsModule],
  templateUrl: './edit.html',
  styleUrl: './edit.css',
})
export class Edit {
  fb=inject(FormBuilder);
  route=inject(ActivatedRoute)
  router=inject(Router);
  userservice=inject(Service);

  userform=this.fb.group({
    name:['',Validators.required],
    age:[null as number |null,Validators.required],
    email:['',[Validators.required,Validators.email]]
  })

  userId='';
  ngOnInit(){
    this.userId=this.route.snapshot.paramMap.get('id') ?? '';
      
    if(this.userId){
      this.userservice.getuser(this.userId).subscribe((emp)=>{console.log('API RESPONSE:', emp);
        this.userform.patchValue({
          name:emp.name,
          age:emp.age,
          email:emp.email,
        })
        
      })
      

    }
  }

  onupdate(){
    if(this.userform.valid){
      const updates:user={
        name:this.userform.value.name!,
        age:Number(this.userform.value.age),
        email:this.userform.value.email!
      }
      this.userservice.updateEmp(this.userId,updates).subscribe(()=>{this.router.navigate(['/'])})
    }
  }

  cancel(){
    this.router.navigate(['/']);
  }


}
