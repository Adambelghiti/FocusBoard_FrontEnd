import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginComponent {
  constructor(private route: Router){}
  login='';
  mdp='';

  OnSubmit(){
    if(this.login.trim()==='admin' && this.mdp.trim()==='admin')
      this.route.navigate(['/dashboard',this.login ])
  }
}
