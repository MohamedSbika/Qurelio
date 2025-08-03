export class CreateFileDto {
  name: string;
  type: string;
  content: Buffer;
  mimeType: string;
  userId: string;
  allowedEditRoles?: string[];
}