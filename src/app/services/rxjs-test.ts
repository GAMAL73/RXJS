import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { RxjsInterface } from '../interfaces/rxjs-interface';
import { Environment } from '../base/Environment';
import { Social } from '../interfaces/social';

@Injectable({
  providedIn: 'root'
})
export class RxjsTest {
  constructor(private _HttpClient:HttpClient){}

  getProducts():Observable<RxjsInterface> {
    return this._HttpClient.get<RxjsInterface>(`${Environment.baseUrl}/api/v1/products`);
  }
  getAllPosts():Observable<Social> {
    return this._HttpClient.get<Social>(`${Environment.baseUrlSocial}/posts`);
  }
  getAllComment():Observable<Social> {
    return this._HttpClient.get<Social>(`${Environment.baseUrlSocial}/posts/1/comments`);
  }
  getPostById(id:number):Observable<Social> {
    return this._HttpClient.get<Social>(`${Environment.baseUrlSocial}/posts/${id}`);
  }

}
