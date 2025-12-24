import { UserProps } from '@/types/suggestionUserProps';
import { FriendsProps } from '@/types/suggestionFriendProps';

export type SuggestionAsideProps = {
  user: UserProps | undefined;
  suggestions: FriendsProps[] | undefined;
};
