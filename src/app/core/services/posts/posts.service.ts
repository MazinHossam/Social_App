import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/enviroment';

@Injectable({
  providedIn: 'root'
})
export class PostsService {

  constructor(private httpClient:HttpClient) { }

  creatpost(data:any):Observable<any>{
    return this.httpClient.post(`${environment.baseUrl}posts`,data)
  }
  AllPosts(page:any):Observable<any>{
    return this.httpClient.get(`${environment.baseUrl}posts?page=${page}`)
  }

}
