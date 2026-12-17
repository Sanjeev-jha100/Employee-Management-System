import { Routes } from '@angular/router';
import { Add } from './add/add';
import { Edit } from './edit/edit';
import { List } from './list/list';

export const routes: Routes = [
    {path:'add',component:Add},
    {path:'edit/:id',component:Edit},
    {path:'',component:List}
];
