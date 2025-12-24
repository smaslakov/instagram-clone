import jwt from 'jsonwebtoken';
import { tokenModel } from '../models/token.model';
import { ApiError } from '../exeptions/apiError';

class AuthService {
  async generateTokens(payload: object) {
    const accessToken = jwt.sign(payload, process.env.JWT_ACCESS_SECRET || '', {
      expiresIn: '10m',
    });

    const refreshToken = jwt.sign(
      payload,
      process.env.JWT_REFRESH_SECRET || '',
      { expiresIn: '30d' },
    );

    return { accessToken, refreshToken };
  }

  async saveToken(refreshToken: string, userId: string) {
    const tokenData = await tokenModel.findOne({ userId });
    if (tokenData) {
      tokenData.refreshToken = refreshToken;

      return tokenData.save();
    }
    return tokenModel.create({ userId, refreshToken });
  }

  async removeToken(refreshToken: string) {
    return tokenModel.deleteOne({ refreshToken });
  }

  async refreshAccessToken(refreshToken: string) {
    if (!refreshToken) throw ApiError.unauthorizedError('User unauthorized');

    const userData = await this.validateRefreshToken(refreshToken);
    const { userId, email } = userData as { userId: string; email: string };

    if (!userId || !email) {
      throw ApiError.unauthorizedError('Invalid refresh token payload');
    }

    const tokenInDb = await tokenModel.find({ refreshToken });

    if (!tokenInDb || !userData) {
      throw ApiError.unauthorizedError('User unauthorized');
    }

    const payload = { userId, email };
    const tokens = await this.generateTokens(payload);

    return tokens.accessToken;
  }

  async validateAccessToken(token: string) {
    try {
      return jwt.verify(token, process.env.JWT_ACCESS_SECRET || '');
    } catch (error: unknown) {
      if (error instanceof Error && error.name === 'TokenExpiredError') {
        return null;
      }
      throw ApiError.unauthorizedError('User unauthorized');
    }
  }

  async validateRefreshToken(token: string) {
    return jwt.verify(token, process.env.JWT_REFRESH_SECRET || '');
  }
}
export const authService = new AuthService();
