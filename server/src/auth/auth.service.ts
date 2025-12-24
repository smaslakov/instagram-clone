import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcryptjs';
import axios, { AxiosError } from 'axios';
import UsersService from '../users/users.service';
import { CreateUserDto } from '../users/dto/createUserDto';
import { LoginDto } from './dto/loginDto';
import { FacebookAuthResponse } from './types/facebookResponse';
import {
  AccessTokenValidationResponse,
  TokensResponse,
} from './types/authServiceResponses';

@Injectable()
export class AuthService {
  private readonly authServiceUrl: string;

  constructor(
    private readonly usersService: UsersService,
    private readonly configService: ConfigService,
  ) {
    const authServicePort = this.configService.get<number>('AUTH_SERVICE_PORT');
    const authServiceHost = this.configService.get<string>('AUTH_SERVICE_HOST');
    const authServiceProtocol = this.configService.get<string>(
      'AUTH_SERVICE_PROTOCOL',
    );
    this.authServiceUrl = `${authServiceProtocol}://${authServiceHost}:${authServicePort}`;
  }

  async signUp(userData: CreateUserDto) {
    const existingUser = await this.usersService.getBy(
      userData.username,
      userData.email,
    );

    if (existingUser) {
      throw new NotFoundException(
        'User with this email or username already exists',
      );
    }

    return this.usersService.create(userData);
  }

  async signIn(loginData: LoginDto): Promise<TokensResponse> {
    const { email, username, password } = loginData;

    const user = await this.usersService.getBy(username, email);

    if (!user) {
      throw new BadRequestException(
        'No user found with such email or username',
      );
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);

    if (!isPasswordMatch) {
      throw new BadRequestException('Invalid password');
    }

    try {
      const { data } = await axios.post<TokensResponse>(
        `${this.authServiceUrl}/api/login`,
        {
          userId: user.id,
          email: user.email,
        },
      );

      if (!data) {
        throw new BadRequestException('Failed to retrieve tokens');
      }

      return data;
    } catch (error) {
      throw new BadRequestException(error, 'Failed to retrieve tokens');
    }
  }

  async signOut(refreshToken: string) {
    try {
      await axios.post<void>(`${this.authServiceUrl}/api/logout`, {
        refreshToken,
      });
    } catch (error) {
      throw new UnauthorizedException('Failed to logout', error);
    }
  }

  async refreshToken(refreshToken: string): Promise<TokensResponse> {
    try {
      const { data } = await axios.post<TokensResponse>(
        `${this.authServiceUrl}/api/refreshAccessToken`,
        { refreshToken },
      );

      return data;
    } catch (error) {
      throw new UnauthorizedException('Failed to refresh token', error);
    }
  }

  async validateAccessToken(accessToken: string, refreshToken: string) {
    try {
      const refreshTokenResponse =
        await this.validateRefreshToken(refreshToken);
      if (!refreshTokenResponse) {
        await this.signOut(refreshToken);
        throw new UnauthorizedException('Invalid refresh token');
      }
    } catch (error) {
      await this.signOut(refreshToken);
      throw new UnauthorizedException('Invalid refresh token', error);
    }
    const response = await axios
      .post<string>(
        `${this.authServiceUrl}/api/validateAccessToken`,
        { accessToken },
        {
          headers: { 'Content-Type': 'application/json' },
        },
      )
      .catch(async (error) => {
        if (axios.isAxiosError(error)) {
          const axiosError = error as AxiosError<AccessTokenValidationResponse>;
          if (
            axiosError.response?.status === 401 &&
            axiosError.response.data.message === 'Access token expired'
          ) {
            return this.refreshToken(refreshToken);
          }
        }
        await this.signOut(refreshToken);
        throw new UnauthorizedException('Invalid access token');
      });
    return response;
  }

  async validateRefreshToken(token: string) {
    const response = await axios.post<string>(
      `${this.authServiceUrl}/api/validateRefreshToken`,
      { token },
      {
        headers: { 'Content-Type': 'application/json' },
      },
    );

    if (response.status !== 200) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    return response.data;
  }

  async facebookLoginRedirect({ user }: FacebookAuthResponse) {
    const { email, bio, providerId, username, profilePictureUrl } = user;

    const existingUser = await this.usersService.getByProviderId(providerId);

    let userId: string;
    if (existingUser) {
      userId = existingUser.id;
    } else {
      const userData: CreateUserDto = {
        email,
        bio,
        profilePictureUrl,
        providerId,
        username,
        password: null,
      };
      const newUser = await this.usersService.create(userData);
      userId = newUser.id;
    }

    const tokensResponse = await fetch(`${this.authServiceUrl}/api/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userId,
        email,
      }),
    });

    return tokensResponse.json();
  }
}
