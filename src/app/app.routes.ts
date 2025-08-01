import { Routes } from '@angular/router';
import { About } from './about/about';
import { Portfolio } from './portfolio/portfolio';
import { Contact } from './contact/contact';
import { Notfound } from './notfound/notfound';
import { Startframework } from './startframework/startframework';


export const routes: Routes = [
    { path: "", redirectTo: 'startframework', pathMatch: 'full' },
    { path: 'startframework', component: Startframework },
    { path: 'about', component: About },
    { path: 'portfolio', component: Portfolio },
    { path: 'contact', component: Contact },
    { path: '**', component: Notfound }

];
