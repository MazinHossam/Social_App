import { Component, InputSignal, OnInit, WritableSignal, inject, input, signal } from '@angular/core';
import { CommentsService } from '../../../core/services/comments/comments.service';
import { Icomment } from '../../../core/interfaces/icomment';
import { pipe } from 'rxjs';
import { DatePipe } from '@angular/common';
import {  FormBuilder, FormGroup, Validators,ReactiveFormsModule} from '@angular/forms';


@Component({
  selector: 'app-comments',
  imports: [DatePipe, ReactiveFormsModule],
  templateUrl: './comments.component.html',
  styleUrl: './comments.component.css'
})
export class CommentsComponent implements OnInit {

  private readonly commentsService=inject(CommentsService)
  private readonly formBuilder=inject(FormBuilder)
postId:InputSignal<string>=input.required()
postcomments:WritableSignal<Icomment[]>=signal([])



creatcommentform ! : FormGroup ;


ngOnInit(): void {
  this.getcomment();
  this.creatcommentform = this.formBuilder.group({
    content: [null, [Validators.required]],
    post: [String(this.postId()),[Validators.required]]
  });
}

Submit():void{
  this.commentsService.creatcommet(this.creatcommentform.value).subscribe({
next:(res)=>{
  console.log(res);
this.postcomments.set(res.comments)
},error:(err)=>{
  console.error(err);
}
  })
}
getcomment(): void {
  this.commentsService.getcomments(this.postId()).subscribe({
    next: (res) => {
      console.log(res);
this.postcomments.set(res.comments);
       
    },
  
    error: (err) => {
      console.error(err);
    }
  });

}

}
