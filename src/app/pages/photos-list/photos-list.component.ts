import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Photo } from '../../models/photo';
import { PhotosService } from '../../services/photos.service';

@Component({
  selector: 'app-photos-list',
  imports: [RouterLink],
  templateUrl: './photos-list.component.html',
  styleUrl: './photos-list.component.scss'
})
export class PhotosListComponent {
  photos = signal<Photo[]>([]);
  constructor(private photoService: PhotosService) {}

  ngOnInit(): void {
    this.photoService.getPhotos().subscribe((res) => this.photos.set(res.slice(0, 20)));
  }
}
