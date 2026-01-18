import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {

  constructor(
    private _router : Router,
    private _snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
  }

  onLogOut(){
    localStorage.removeItem('token')
    localStorage.removeItem('userRole')
    this._router.navigate(['sign-up'])
    this._snackbar.openSnackbar('You have Logged Out !!')
  }

}
