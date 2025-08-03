import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { RefreshToken } from './refresh-token.schema';
import { ResetToken } from './reset-token.schema';

export type UsersDocument = Users & Document;

@Schema()
export class Users {
  @Prop({ required: true, default: '' })
  email: string;

  @Prop({ required: true, default: '' })
  password: string;

  @Prop({ required: true, default: '' })
  firstName: string;

  @Prop({ required: true, default: '' })
  lastName: string;

  @Prop({ type: [{ type: MongooseSchema.Types.ObjectId, ref: 'RefreshToken' }], default: [] })
  refreshTokens: RefreshToken[];

  @Prop({ default: false })
  verified: boolean;

  @Prop({ type: [{ type: MongooseSchema.Types.ObjectId, ref: 'ResetToken' }], default: [] })
  resetTokens: ResetToken[];


@Prop({ default: "employee", enum: ["employee", "admin", "quality manager", "auditor", "tech manager", "top management"] })
  role: string;

  @Prop({ default: false })
  isActive: boolean;



}
export const UsersSchema = SchemaFactory.createForClass(Users);
