import { HttpClient } from '@angular/common/http';
import {  inject, Injectable } from '@angular/core';
import { user } from './models';

@Injectable({
  providedIn: 'root',
})
export class Service {
  private http=inject(HttpClient);


  private apiUrl ='http://127.0.0.1:8000/employees/';

  getEmployees(){
    return this.http.get<user[]>(this.apiUrl);
  };
  addEmployee(data:user){
    return this.http.post<user>(this.apiUrl,data);
  };
  updateEmp(id:string,data:user){
    return this.http.put<user>(`${this.apiUrl}${id}/`,data);
  }
  delEmp(id:string){
    return this.http.delete<user>(`${this.apiUrl}${id}/`)

  }
  getuser(id:string){
    return this.http.get<user>(`${this.apiUrl}${id}/`);
  }

  
  
}
