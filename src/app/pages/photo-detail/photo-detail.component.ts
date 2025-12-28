import { Component, signal } from '@angular/core';
import { PhotosService } from '../../services/photos.service';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { Photo } from '../../models/photo';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-photo-detail',
  imports: [RouterLink],
  templateUrl: './photo-detail.component.html',
  styleUrl: './photo-detail.component.scss'
})
export class PhotoDetailComponent {
  photoDetail = signal<Photo>({
    id: '',
    author: '',
    width: 0,
    height: 0,
    url: '',
    download_url: ''
  });

  constructor(
    private photoService: PhotosService,
    private activatedRoute: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    
    const identifier = this.activatedRoute.snapshot.paramMap.get('id');
    console.log('Identifier--> ', identifier);

    if(identifier) {
      this.photoService.getPhotoById(identifier).subscribe((img) => {
        if(!img) {
          this.router.navigateByUrl('/');
        }
        this.photoDetail.set(img);
        console.log('photoDetail--> ', this.photoDetail());
      }
    )}
  }
}
