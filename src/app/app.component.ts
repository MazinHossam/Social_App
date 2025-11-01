import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgxSpinnerComponent } from "ngx-spinner";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { initFlowbite } from 'flowbite';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgxSpinnerComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})


  export class AppComponent implements OnInit {
  ngOnInit() {
    AOS.init({
      duration: 800,  // سرعة الأنيميشن
      easing: 'ease-in-out', // نوع الحركة
      once: true, // لو true مش هيكرر الأنيميشن بعد أول مرة
    });
  
    initFlowbite();
  
  }

}


