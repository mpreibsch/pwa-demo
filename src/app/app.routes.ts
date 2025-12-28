import { Routes } from '@angular/router';
import { PhotoDetailComponent } from './pages/photo-detail/photo-detail.component';
import { PhotosListComponent } from './pages/photos-list/photos-list.component';

export const routes: Routes = [
    { path: '', redirectTo: 'photos', pathMatch: 'full' },
    { path: 'photos', component: PhotosListComponent },
    { path: 'photos/:id', component: PhotoDetailComponent}
];
