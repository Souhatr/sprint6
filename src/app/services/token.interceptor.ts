import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';
const exclude_array : string[] = ['/login','/register','/verifyEmail'];
function toExclude(url :string)
{
var length = exclude_array.length;
for(var i = 0; i < length; i++) {
if( url.search(exclude_array[i]) != -1 )
return true;
}
return false;
}
export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
  /*const authService = inject(AuthService); 
const toExclude = "/login";
//tester s'il sagit de login, on n'ajoute pas le header Authorization 
//puisqu'on a pas encode de JWT (il est null)
if(req.url.search(toExclude) === -1){
let jwt = authService.getToken();
let reqWithToken = req.clone( {
setHeaders: { Authorization : "Bearer "+jwt}
})
return next(reqWithToken);
} 
return next(req);*/
const authService = inject(AuthService); 
if (!toExclude(req.url))
{
let jwt = authService.getToken();
let reqWithToken = req.clone( {
setHeaders: { Authorization : "Bearer "+jwt}
})
return next(reqWithToken);
} 
return next(req);
}
