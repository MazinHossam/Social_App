import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/enviroment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CommentsService {

  constructor(private httpClient:HttpClient) { }

  getcomments(id:any):Observable<any>{
    return this.httpClient.get(`${environment.baseUrl}posts/${id}/comments`);
  }
  creatcommet(data:any):Observable<any>{
    return this.httpClient.post(`${environment.baseUrl}comments`,data);
  }
}
