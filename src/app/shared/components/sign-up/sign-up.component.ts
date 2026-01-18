import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { IsignUp } from '../../models/login';
import { AuthService } from '../../services/auth.service';
import { SnackbarService } from '../../services/snackbar.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.scss']
})
export class SignUpComponent implements OnInit {

  logInActive : boolean = false;
  @ViewChild('signUpForm') signUpForm !: NgForm;
  @ViewChild('logInForm') logInForm !: NgForm;

  constructor(
    private _authService : AuthService,
    private _snackbar: SnackbarService,
    private _router : Router
  ) { }

  ngOnInit(): void {
  }

  signUpformSubmit(){
    if(this.signUpForm.valid){
      let obj: IsignUp = this.signUpForm.value
      this._authService.signUp(obj)
          .subscribe({
            next: res => {
              console.log(res);
              this.signUpForm.reset()
            },

            error: err => {
              console.log(err);
            }
          })
    }
  }

  logInFormSubmit(){
    if(this.logInForm.valid){
      let obj = this.logInForm.value
      this._authService.logIn(obj)
          .subscribe({
            next: res => {
              if(res){
              let resObj = res
              this._authService.saveToken(resObj.token)
              this._authService.saveUserRole(resObj.userRole)
              this.logInForm.reset()
              this._snackbar.openSnackbar(resObj.message)
              this._router.navigate(['home'])
              }
            },
            error: err => {
              console.log(err);
            }
          })
    }
  }

}
