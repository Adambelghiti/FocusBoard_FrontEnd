import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class NavbarComponent implements OnInit{

  login='';
  constructor(public route:ActivatedRoute, public router: Router){}

  ngOnInit(){
    this.route.paramMap.subscribe(params=>{
      this.login= String(params.get('login'));
    })
  }
  logout(){
    this.router.navigate(['/login'])
  }
}
