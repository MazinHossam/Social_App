
import { Component, inject, OnInit } from '@angular/core';
import { PostsService } from '../../core/services/posts/posts.service';
import { ALLPOST } from '../../core/interfaces/allpost';
import { DatePipe, formatDate } from '@angular/common';
import { initFlowbite } from 'flowbite';
import { FlowService } from '../../core/services/flowbite/flow.service';
import { CommentsComponent } from "../../shared/Comments/comments/comments.component";
import { FormsModule } from '@angular/forms';
import {  NgxSpinnerService } from 'ngx-spinner';
import 'aos/dist/aos.css';



@Component({
  selector: 'app-time-line',
  imports: [DatePipe, CommentsComponent,FormsModule],
  templateUrl: './time-line.component.html',
styleUrls: ['./time-line.component.scss']

})

export class TimeLineComponent implements OnInit {

private readonly postsService=inject(PostsService)
private readonly flowbiteService=inject(FlowService)
private readonly ngxSpinnerService=inject(NgxSpinnerService)

 //text area data binding
savedtext:string='';
//img upload data binding
savedimg:any


allposts : ALLPOST[]=[]

  ngOnInit(): void {
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });
    this.getAllPosts()
  }

currentPage:any=16;
numberOfPages:any=0;
getAllPosts():void{ 
      this.ngxSpinnerService.show();
  this.postsService.AllPosts(this.currentPage).subscribe({
  next:(res: {
    numberOfPages: any; posts: any; 
})=>{
    // console.log(res.posts);
    this.allposts=res.posts
        this.ngxSpinnerService.hide();

  },
  error:(err: any)=>{ 
    console.log("qwklej",err);
  }

})
}
//img upload logic
savedimglogic(e: Event){
  
if (e.target != null) {
  const inputElement = e.target as HTMLInputElement;
  console.log(inputElement.files);
  this.savedimg = inputElement.files![0];
}
}

//submit post

submitdata(){
const data=new FormData();
data.append('body' , this.savedtext)
data.append('image' , this.savedimg)

  this.postsService.creatpost(data).subscribe({
    next:(res)=>{
      console.log(res);
      this.getAllPosts()
   
    },
    error:(err)=>{
      console.log("error",err);
       
    }
  })
}



//next and prev page
prevPage(){
  if (this.currentPage > 1) {
this.currentPage--;
   this.getAllPosts();

  }
}

nextpage(){
   this.ngxSpinnerService.show();
console.log("next");
this.currentPage++;
   this.getAllPosts();


       
}

}