import { inject, Injectable } from "@angular/core";
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from "@angular/router";
import { Observable } from "rxjs";
import { AuthService } from "./auth.service";

@Injectable({
    providedIn : 'root'
})

export class AuthGaurd implements CanActivate {

    private _authService = inject(AuthService)
    private _router = inject(Router)

    token : boolean = this._authService.getToken()

    canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): 
    Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
        
        console.log(this.token);
        
        if(this.token === true){
            return true
        }else{
            return this._router.createUrlTree(['sign-up'])
        }
    }
}