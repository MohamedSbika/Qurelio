export interface Document {
  id: string;
  filename: string;
  size: number;
  mimetype: string;
  createdAt: string;
  updatedAt: string;
  path?: string;
  url?: string;
}

export interface DocumentUploadResponse {
  message: string;
  document: Document;
}