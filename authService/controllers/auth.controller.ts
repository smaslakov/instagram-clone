import { NextFunction, Request, Response } from 'express';
import { authService } from '../services/auth.service';
import { ApiError } from '../exeptions/apiError';
import { loginDto } from '../dtos/loginDto';

class AuthController {
  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { error } = loginDto.validate(req.body);
      if (error) {
        return next(ApiError.badRequest('Validation error'));
      }
      const { email, userId } = req.body;
      const tokens = await authService.generateTokens({ email, userId });
      await authService.saveToken(tokens.refreshToken, userId);

      return res.json(tokens);
    } catch (e) {
      next(e);
    }
  }

  async logout(req: Request, res: Response, next: NextFunction) {
    try {
      const { refreshToken } = req.cookies;
      const token = await authService.removeToken(refreshToken);

      return res.json(token);
    } catch (e) {
      next(e);
    }
  }

  async validateAccessToken(req: Request, res: Response, next: NextFunction) {
    try {
      const { accessToken } = req.body;
      const userData = await authService.validateAccessToken(accessToken);

      if (!userData) {
        return next(ApiError.unauthorizedError('Access token expired'));
      }

      return res.json(userData);
    } catch (e) {
      console.log(e);
      next(ApiError.unauthorizedError('Invalid access token'));
    }
  }

  async validateRefreshToken(req: Request, res: Response, next: NextFunction) {
    try {
      const { token } = req.body;
      const userData = await authService.validateRefreshToken(token);

      return res.json(userData);
    } catch (e) {
      console.log(e);
      next(ApiError.unauthorizedError('User is not authorized'));
    }
  }

  async refreshAccessToken(req: Request, res: Response, next: NextFunction) {
    try {
      const { refreshToken } = req.body;

      const token = await authService.refreshAccessToken(refreshToken);

      return res.json(token);
    } catch (e) {
      console.log(e);
      next(ApiError.unauthorizedError('User is not authorized'));
    }
  }
}
export const authController = new AuthController();
