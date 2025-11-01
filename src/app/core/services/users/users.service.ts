import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/enviroment';
import { jwtDecode } from "jwt-decode";

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  constructor(private httpClient:HttpClient) { }

signup(data:any):Observable<any>{
  return this.httpClient.post(`${environment.baseUrl}users/signup`,data)

}
signin(data:any):Observable<any>{
  return this.httpClient.post(`${environment.baseUrl}users/signin`,data)

}
changPass(data:any):Observable<any>{
  return this.httpClient.patch(`${environment.baseUrl}users/change-password`,data)

}
uploadPhoto(data:any):Observable<any>{
  return this.httpClient.put(`${environment.baseUrl}users/upload-photo`,data)

}
loggetUser():Observable<any>{
  return this.httpClient.get(`${environment.baseUrl}users/profile-data`)

}
getuserdata():void{
  console.log(jwtDecode(localStorage.getItem('Token')||''));

}



}
