import { FacebookUser } from './facebookUser';

export interface FacebookAuthResponse {
  user: FacebookUser;
  accessToken: string;
}
