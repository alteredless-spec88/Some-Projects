import { HttpClient } from '@angular/common/http';
import { API_PREFIX } from '../../services/tokens';
import { Component, inject, input, output, signal } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { heroCamera } from '@ng-icons/heroicons/outline';
import { NgOptimizedImage } from "@angular/common";


interface CloudinaryResponse {
  secure_url: string
}

//const CLOUDINARY_UPLOAD_PRESET =  'airbnb-klon'
//const CLOUDINARY_CLOUD_NAME = '#' /* Burayı videoda 4:54:25. saniyede gördüğün şekilde yap, cloudinary.com üzerinden hesap açıp resimleri oraya yükleteceksin..*/

  @Component({
  selector: 'app-image-upload',
  imports: [NgIcon, NgOptimizedImage],
  viewProviders: [provideIcons({heroCamera})],
  templateUrl: './image-upload.component.html',
  })

  export class ImageUploadComponent {
    private http = inject(HttpClient)
    private apiPrefix = inject(API_PREFIX)
    imageSrc = input<string>('')
    imageChange = output<string>()
    isUploading = signal(false)

  onFileSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0]
    if (!file) return
    const formData = new FormData()
    formData.append('file', file)

    //formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET) bu kısmı cloudinary kullanacağın zaman aktif edebilirsin.

    this.isUploading.set(true)

   /*
    this.http.post<CloudinaryResponse>(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
      formData,
      {withCredentials: false}
    )
    Bu kısım da cloudinary için kullanılacak..    */

    this.http.post<CloudinaryResponse>(
      `${this.apiPrefix}/api/upload`,
      formData
      )

   .subscribe ({

    next: (res) => {
      console.log("image", res.secure_url)
      this.imageChange.emit(res.secure_url)
      this.isUploading.set(false)

    },

    error: (err) => {
      console.log("error", err)
      this.isUploading.set(false)
    }
  })

}}
