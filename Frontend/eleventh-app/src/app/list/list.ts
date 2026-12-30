import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Service } from '../service';

@Component({
  selector: 'app-list',
  imports: [RouterLink],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List {
Employees=signal<any[]>([])
  userservice=inject(Service);
  router=inject(Router)

  ngOnInit(){
    this.loaddata()
  }

  loaddata(){
    this.userservice.getEmployees().subscribe((data)=>{
      this.Employees.set(data)
    })
  }

  delemployee(id:string){
    if(confirm("Can You Delete this User..")){
      this.userservice.delEmp(id).subscribe(()=>this.loaddata())
    }}

  
    

  


  

}

