import * as React from 'react';
import { Suggestion } from '@/app/components/components/home/suggestionsAside/suggestion';
import Link from 'next/link';
import { SuggestionAsideProps } from '@/types/suggestionAsideProps';
import { SUGGESTION_LINKS } from '@/constants';

export function SuggestionsAside({ user, suggestions }: SuggestionAsideProps) {
  return (
    <aside className="hidden md:flex flex-col gap-3 w-full max-w-xs">
      {user ? (
        <div className="flex items-center gap-2 w-full">
          <Suggestion
            profilePictureUrl={user.profilePictureUrl}
            username={user.username}
            bio={user.bio}
            id={user.id}
            variant="normal"
          />
          <div className="flex justify-end align-middle w-full">
            <Link
              href="/client/public"
              className="font-segoe text-blue-500 text-xs font-semibold leading-[10px] tracking-[0]"
            >
              Switch
            </Link>
          </div>
        </div>
      ) : (
        <p className="text-gray-500 text-sm">You are not authorized.Login.</p>
      )}
      {/* Profile Switch Section */}

      {/* Suggestions Section */}
      <div className="flex justify-between">
        <h2 className="font-segoe text-md text-gray-400 font-semibold text-sm leading-[10px] tracking-[0]">
          Suggestions For You
        </h2>
        <button
          type="button"
          className="font-segoe text-black text-xs font-semibold leading-[10px] tracking-[0]"
        >
          See all
        </button>
      </div>

      {/* Profile Suggest Section */}
      <ul className="flex flex-col gap-2">
        {suggestions && suggestions.length > 0 ? (
          suggestions.map((suggestion) => (
            <li key={suggestion.id} className="flex items-center gap-4">
              <Suggestion
                profilePictureUrl={suggestion.profilePictureUrl}
                username={suggestion.username}
                bio={`${suggestion.mutualFollowers} mutual followers`}
                variant="small"
                id={suggestion.id}
              />
              {/* Follow Button */}
              <div className="flex justify-center align-middle w-full">
                <button
                  className="text-blue-500 text-xs font-segoe font-semibold"
                  type="button"
                >
                  Follow
                </button>
              </div>
            </li>
          ))
        ) : (
          <p className="text-gray-500 text-sm">No suggestions available.</p>
        )}
      </ul>

      {/* Footer Section */}
      <div className="text-xs text-center text-gray-200 mt-7">
        <div className="flex flex-start flex-wrap pr-7 gap-1">
          {SUGGESTION_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-segoe text-[11px] hover:underline text-gray-300 leading-[10px] tracking-[0]"
            >
              {link.text}
            </Link>
          ))}
        </div>
        <div className="font-segoe text-[11px] flex flex-start mt-5 text-gray-300 leading-[10px] tracking-[0]">
          <span>© 2021 INSTAGRAM FROM STEVE</span>
        </div>
      </div>
    </aside>
  );
}
