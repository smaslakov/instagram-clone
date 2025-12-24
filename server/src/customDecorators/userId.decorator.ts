import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import * as jwt from 'jsonwebtoken';
import { Request } from 'express';

export const User = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request: Request = ctx.switchToHttp().getRequest();
    const token = request.cookies.accessToken;

    if (!token) {
      throw new Error('Authorization token is missing');
    }

    const { userId } = jwt.decode(token) as { userId: string };

    if (!userId) {
      throw new Error('Invalid token or user ID not found');
    }

    return userId;
  },
);
