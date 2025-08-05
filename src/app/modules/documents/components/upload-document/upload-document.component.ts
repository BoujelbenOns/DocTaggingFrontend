import { Component, OnInit } from '@angular/core';
import { DocumentService } from 'src/app/services/document.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-upload-document',
  templateUrl: './upload-document.component.html',
  styleUrls: ['./upload-document.component.css']
})
export class UploadDocumentComponent implements OnInit{
  selectedFile!: File | null;
  tags: string = '';
  uploadMessage: string = '';
  domaines: any[] = []; 
  selectedDomaineName: string = ''; 

  constructor(private documentService: DocumentService, private userService: UserService) {}

  ngOnInit(): void {
    this.userService.getDomaines().subscribe({
      next: (data) => {
        this.domaines = data;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des domaines', err);
      }
    });
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  onUpload() {
  if (!this.selectedFile) {
    this.uploadMessage = 'Veuillez sélectionner un fichier.';
    return;
  }

  this.documentService.uploadDocument(this.selectedFile, this.tags, this.selectedDomaineName).subscribe({
    next: (response) => {
      alert('Upload réussi !');  
      this.uploadMessage = '';  
      this.selectedFile = null;
      this.tags = '';
      this.selectedDomaineName = '';
    },
    error: (err) => {
      this.uploadMessage = 'Erreur lors de l’upload : ' + err.error;
    }
  });
}

}
