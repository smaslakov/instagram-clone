import { Schema, model } from 'mongoose';

const TokenSchema = new Schema({
  refreshToken: {
    type: 'string',
    required: true,
  },
  userId: {
    type: 'string',
    required: true,
  },
});
export const tokenModel = model('Token', TokenSchema);
