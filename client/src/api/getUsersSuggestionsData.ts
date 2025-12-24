'use server';

import { getMutualFollowersNumber } from '@/api/getMutualFollowersNumber';
import { FriendsProps } from '@/types/suggestionFriendProps';
import { UserProps } from '@/types/suggestionUserProps';
import { api } from '@/api/apiClient';
import { cookies } from 'next/headers';

export const getUsersSuggestionsData = async () => {
  const cookieHeaders = await cookies();
  const usersResponse = await api.get<UserProps[]>(`/v1/suggestions/users`, {
    headers: {
      Cookie: cookieHeaders.toString(),
    },
  });
  const suggestionsData: FriendsProps[] = await Promise.all(
    usersResponse.data.map(async (user) => {
      const mutualFollowersNumber = await getMutualFollowersNumber(user.id);
      return {
        ...user,
        mutualFollowers: mutualFollowersNumber.count,
      };
    }),
  );

  return suggestionsData;
};
