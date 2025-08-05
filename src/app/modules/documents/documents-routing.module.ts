import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DocumentsComponent } from './documents.component';
import { UploadDocumentComponent } from './components/upload-document/upload-document.component';
import { ListDocumentsComponent } from './components/list-documents/list-documents.component';

const routes: Routes = [
  { path: '', component: DocumentsComponent },
  { path: 'upload', component: UploadDocumentComponent },
  { path: 'files', component: ListDocumentsComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DocumentsRoutingModule { }
