import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DocumentsRoutingModule } from './documents-routing.module';
import { DocumentsComponent } from './documents.component';
import { UploadDocumentComponent } from './components/upload-document/upload-document.component';
import { FormsModule } from '@angular/forms';
import { ListDocumentsComponent } from './components/list-documents/list-documents.component';


@NgModule({
  declarations: [
    DocumentsComponent,
    UploadDocumentComponent,
    ListDocumentsComponent
  ],
  imports: [
    CommonModule,
    DocumentsRoutingModule,
    FormsModule
  ]
})
export class DocumentsModule { }
