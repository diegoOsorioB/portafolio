import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ProjectDetail } from './components/projects/project-detail/project-detail';
import { CarSystem } from './components/projects/car-system/car-system';

export const routes: Routes = [
    {
        path:'',component: Home
    },
    {
        path: 'projects/idmusic',
        component:ProjectDetail
    },
    {
        path: 'projects/carsistem',
        component:CarSystem
    }
];
