import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { RxjsTest } from '../services/rxjs-test';
import { combineLatest, concatMap, delay, distinct, distinctUntilChanged, filter, finalize, forkJoin, map, mergeMap, of, switchMap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Social } from '../interfaces/social';
import {ReactiveFormsModule, FormControl } from '@angular/forms';
@Component({
  selector: 'app-rxjs-operator',
  imports: [ReactiveFormsModule],
  templateUrl: './rxjs-operator.html',
  styleUrl: './rxjs-operator.css'
})
export class RXJSOperator implements OnInit {
private _RxjsTest=inject(RxjsTest);
private destroyRef=inject(DestroyRef);
loading:boolean =false;
numbers=of(1, 2, 3, 1, 4, 5, 5, 6, 7, 8, 9, 9, 10);
postId=of ({ id: 1, title: 'Post Title', content: 'Post Content' });
cites=of(
  {name:'Cairo', t :1000},
  {name:'Alexandria', t :4000},
  {name:'Giza', t :10},
  {name:'Aswan', t :0},
  {name:'Luxor', t :50},
  {name:'Asyut', t :100},
  {name:'Port Said', t :500},
  {name:'Suez', t :1500},
  {name:'Suezrrr', t :1500},
  {name:'Suezuyyu', t :1500},
  {name:'Sueziop', t :1500},
  {name:'Suezwer', t :1500},
);
ImgeUrl=of('https://example.com/image/');
searchControl = new FormControl('');

  ngOnInit(): void {
      console.log('RXJSOperator component initialized');
      // this.getAllProducts();
      // this.test_Distenct();
      // this.getAllPosts();
      // this.getPostsById();
      // this.switchMapExample();
      // this.DiffBtwMerge_Concate();
      // this.Filter_find();
      // this.forkjoinExample();
      // this.combileLatestExample();
  }

  getAllProducts() {
    console.log('Fetching all products...');
    this._RxjsTest.getProducts().pipe(
      map(res =>{
        this.loading = true;
        res.data.map(p =>{
          p.price = p.price * 10;
          return p;
        })
        return res.data;
      }),
      takeUntilDestroyed(this.destroyRef),
      finalize(()=>this.loading = false)
    ).subscribe({
      next: (res) => {
        console.log('products:', res);
      }
      ,
      error: (err) => {
        console.error('Error fetching products:', err);
      }
    });
  }

  test_Distenct() {
    this.numbers.pipe(
      distinct(),//بيشيل اي داتا متكرره ورا بعض او لا
      //distinctUntilChanged(),//بيشيل الداتا المتكرره بس لو في داتا متكرره ورا بعض بس
      takeUntilDestroyed(this.destroyRef),
      finalize(() => console.log('Distinct operation completed'))
    ).subscribe({
      next: (res) => {
        console.log('Distinct numbers:', res);
      }
    })
  }

  getAllPosts(){
    this._RxjsTest.getAllPosts().pipe(
      mergeMap((post)=> {
        return this._RxjsTest.getAllComment().pipe(
          map((comments) => {
            return { ...post, ...comments };
          })
        )
      })
      , takeUntilDestroyed(this.destroyRef),
      finalize(()=>this.loading = false)
    ).subscribe({
      next: (res) => {
        console.log('All posts and comments:', res);
      },
      error: (err) => {
        console.error('Error fetching posts and comments:', err);
      }
    }
    )
  }

  getPostsById() {
    this.postId.pipe(
      switchMap((res) => {
        return this._RxjsTest.getPostById(res.id)
      })
      , takeUntilDestroyed(this.destroyRef),
      finalize(() => this.loading = false)

    ).subscribe({
      next: (res) => {
        console.log('Post by ID:', res);
      },
      error: (err) => {
        console.error('Error fetching post by ID:', err);
      }
    })
  }

  switchMapExample() {
    this.searchControl.valueChanges
      .pipe(
        switchMap((query:any) => {
          return this._RxjsTest.getPostById(query).pipe();
        })
      )
      .subscribe({
        next: (result) => {
          console.log('Result:', result)
        },
        error: (err) => console.error('Error:', err),
      });
  }

  DiffBtwMerge_Concate(){
    this.cites.pipe(
      mergeMap((cite)=>{
        return this.ImgeUrl.pipe(
          delay(cite.t),
          map((url) => {
            return { city: cite.name, imageUrl: url + cite.name};
          })
        )
      })
      ,takeUntilDestroyed(this.destroyRef),
      finalize(()=>this.loading = false)
    ).subscribe({
      next: (res) => {
        console.log('City with image URL:', res);
      }
      ,
      error: (err) => {
        console.error('Error fetching city image URL:', err);
      }
    });
  }

  Filter_find(){

    this.cites.pipe(
      filter((res)=>{
        return res.name.includes('Suez')
      })
    ).subscribe({
      next: res=>{
        console.log('Filtered cities:', res);
      }
    })

  }

  forkjoinExample() {
    const concatData= forkJoin (this.numbers,this.postId,this.cites);
    concatData.pipe(
      takeUntilDestroyed(this.destroyRef),
      finalize(() => this.loading = false)
    ).subscribe({
      next: (res) => {
        console.log('ForkJoin result:', res);
      },
      error: (err) => {
        console.error('Error in ForkJoin:', err);
      }
    });
  }

  combileLatestExample() {
    combineLatest([this.cites, this.postId, this.numbers])
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.loading = false)
      )
      .subscribe({
        next: (res) => {
          console.log('CombineLatest result:', res);
        },
        error: (err) => {
          console.error('Error in CombineLatest:', err);
        }
      });
  }

  }
