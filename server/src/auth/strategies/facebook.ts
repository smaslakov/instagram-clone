import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Profile, Strategy } from 'passport-facebook';
import { ConfigService } from '@nestjs/config';
import { FacebookUser } from '../types/facebookUser';

@Injectable()
export class FacebookStrategy extends PassportStrategy(Strategy, 'facebook') {
  constructor(private readonly configService: ConfigService) {
    const CLIENT_ID = configService.get<string>('FACEBOOK_APP_ID');
    const CLIENT_SECRET = configService.get<string>('FACEBOOK_APP_SECRET');
    const CALLBACK_URL = `${configService.get<string>('MAIN_APPLICATION_PROTOCOL')}://${configService.get<string>('MAIN_APPLICATION_HOST')}:${configService.get<number>('MAIN_APPLICATION_PORT')}/api/auth/facebook/redirect`;
    super({
      clientID: CLIENT_ID,
      clientSecret: CLIENT_SECRET,
      callbackURL: CALLBACK_URL,
      scope: ['email', 'public_profile'],
      profileFields: ['id', 'emails', 'name', 'picture.type(large)'],
    });
  }

  async validate(
    accessToken: string,
    refreshToken: string,
    profile: Profile,
  ): Promise<{ user: FacebookUser; accessToken: string }> {
    const { id, name, emails, photos } = profile;

    if (!emails || !emails.length) {
      throw new Error('Email not provided by Facebook');
    }

    const user: FacebookUser = {
      email: emails[0].value,
      bio: `${name.givenName} ${name.familyName}`,
      providerId: id,
      profilePictureUrl: photos ? photos[0].value : null,
      username: `${name.givenName}`,
    };

    return {
      user,
      accessToken,
    };
  }
}
