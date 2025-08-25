import { PartialType } from "@nestjs/swagger";
import { createUserDto } from "./createuser.dto";

export class updateUserDto extends PartialType(
  createUserDto
) {
  
}