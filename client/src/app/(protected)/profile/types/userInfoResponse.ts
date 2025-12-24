import { ProfileInfoProps } from '@/app/(protected)/profile/types/profileInfoProps';

export type UserInfoResponse = Pick<
  ProfileInfoProps,
  'username' | 'bio' | 'profilePictureUrl'
>;
