export class UpdateFileDto {
  name?: string;
  content: Buffer;
  type: string;
  mimeType: string;
  userId: string;
  allowedEditRoles?: string[];
}