import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const mygurdGuard: CanActivateFn = (route, state) => {
    const router=inject(Router);
if(localStorage.getItem('Token') !==null){

return true;
}else{
router.navigate(['/login']);
  return false;
}
};
