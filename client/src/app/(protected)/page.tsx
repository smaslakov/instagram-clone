'use client';

import { Feed } from '@/app/components/components/home/posts/feed';
import { SuggestionsAside } from '@/app/components/components/home/suggestionsAside/suggestionsAside';
import { useEffect, useState } from 'react';
import { getUser } from '@/api/getUser';
import { UserProps } from '@/types/suggestionUserProps';
import { getUsersSuggestionsData } from '@/api/getUsersSuggestionsData';
import * as React from 'react';
import { FriendsProps } from '@/types/suggestionFriendProps';
import { PostProps } from '@/types/postProps';
import { getPostsSuggestionsData } from '@/api/getPostsSuggestionsData';
import { PostSkeleton } from '../components/components/skeletons/postSkeleton';

export default function Home() {
  const [user, setUser] = useState<UserProps>();
  const [isLoading, setIsLoading] = useState(true);
  const [suggestions, setSuggestions] = useState<FriendsProps[]>();
  const [posts, setPosts] = useState<PostProps[]>();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const userData = await getUser();
        setUser(userData);

        const [usersSuggestions, postsSuggestions] = await Promise.all([
          getUsersSuggestionsData(),
          getPostsSuggestionsData(1, 10),
        ]);

        setSuggestions(usersSuggestions);
        setPosts(postsSuggestions);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  if (isLoading) {
    return <PostSkeleton />;
  }

  return (
    <div className="flex justify-center mt-6 w-full gap-5">
      <Feed posts={posts} />
      <SuggestionsAside user={user} suggestions={suggestions} />
    </div>
  );
}
