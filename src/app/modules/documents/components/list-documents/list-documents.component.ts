// list-documents.component.ts
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { DocumentService } from '../../../../services/document.service'; // adapte le chemin
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-list-documents',
  templateUrl: './list-documents.component.html',
  styleUrls: ['./list-documents.component.css']
})
export class ListDocumentsComponent implements OnInit {

  documents: any[] = [];
  errorMessage = '';

  constructor(private documentService: DocumentService,private authService: AuthService,private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadDocuments();
    console.log('Token:', this.authService.getToken());
    console.log('Client Roles:', this.authService.getClientRoles());
    console.log('Permissions:', this.authService.getPermissionsFromRoles());
  }

  loadDocuments(): void {
  this.documentService.getDocuments().subscribe({
    next: (data) => {
      this.documents = data;
      this.cdr.detectChanges(); // <-- ajoute ça
    },
    error: (err) => {
      this.errorMessage = 'Erreur lors du chargement des documents : ' + err.message;
    }
  });
}


  editingDoc: any = null;
  editTags: string = '';

download(id: number) {
  const doc = this.documents.find(d => d.id === id);
  this.documentService.downloadDocument(id).subscribe({
    next: (data) => {
      const blob = new Blob([data]);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = doc.filename; 
      a.click();
      window.URL.revokeObjectURL(url);
    },
    error: (err) => {
      this.errorMessage = 'Erreur lors du téléchargement : ' + err.message;
    }
  });
}

delete(id: number) {
  if (!confirm('Confirmer la suppression ?')) return;

  this.documentService.deleteDocument(id).subscribe({
    next: () => {
      this.documents = this.documents.filter(doc => doc.id !== id); 
    },
    error: (err) => {
      this.errorMessage = 'Erreur lors de la suppression : ' + err.message;
    }
  });
}

toggleEdit(doc: any) {
  this.editingDoc = doc;
  this.editTags = doc.tags;
}

saveTags(id: number) {
  this.documentService.updateTags(id, this.editTags).subscribe({
    next: () => {
      this.editingDoc = null;
      this.loadDocuments();
    },
    error: (err) => {
      this.errorMessage = 'Erreur lors de la mise à jour : ' + err.message;
    }
  });
}

canDownload(doc: any): boolean {
  return this.authService.hasPermission(doc.domaine.name, 'Upload');
}

canEdit(doc: any): boolean {
  return this.authService.hasPermission(doc.domaine.name, 'Write');
}

canDelete(doc: any): boolean {
  return this.authService.hasPermission(doc.domaine.name, 'Delete');
}

getFileIcon(fileType: string): string {
  const extension = fileType?.split('/').pop()?.toLowerCase() || 'default';
  
  const icons = {
    'pdf': '📄',  
    'txt': '📝',  
    'default': '📝'
  };

  return icons[extension as keyof typeof icons] || icons.default;
}


}
