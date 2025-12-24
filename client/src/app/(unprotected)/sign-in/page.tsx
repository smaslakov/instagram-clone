'use client';

import Image from 'next/image';
import { CustomInput } from '@/app/components/ui/customInput';
import { Button } from '@/app/components/ui/button';
import Link from 'next/link';
import { useForm, SubmitHandler } from 'react-hook-form';
import { ISignInData } from '@/types/signInForm';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { API_URL } from '@/constants';
import { signIn } from '@/app/(unprotected)/sign-in/api/signIn';
import { ErrorMessage } from '@hookform/error-message';
import * as React from 'react';
import { parseEmailOrUsername } from '@/app/(unprotected)/sign-in/utils/parseNameOrUsername';
import { AxiosError } from 'axios';

export default function SignIn() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ISignInData>();
  const router = useRouter();
  const [responseError, setResponseError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit: SubmitHandler<ISignInData> = async (data) => {
    const { emailOrUsername, password } = data;
    const { email, username } = parseEmailOrUsername(emailOrUsername);

    setIsLoading(true);
    setResponseError(null);

    try {
      await signIn(password, username, email);
      router.push('/');
    } catch (error) {
      const submitErrorMessage =
        error instanceof AxiosError
          ? error.response?.data?.message ||
            'An error occurred during sign in. Please try again.'
          : 'An unexpected error occurred';
      setResponseError(submitErrorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mt-20 flex flex-col items-center gap-4">
      <div className="flex flex-col max-w-xs w-full items-center border border-gray-300 gap-5 pb-5 bg-white">
        <Image
          src="/icons/logo.svg"
          alt="Logo"
          width={150}
          height={30}
          className="m-10"
        />
        <form className="flex flex-col gap-3" onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col items-center gap-2">
            <CustomInput
              id="emailOrUsername"
              label="Email or Username"
              type="text"
              register={register}
              required
              error={errors.emailOrUsername?.message}
            />
            <CustomInput
              id="password"
              label="Password"
              type="password"
              register={register}
              required
              validate={{
                minLength: {
                  value: 8,
                  message: 'Password must be at least 8 characters long',
                },
              }}
              error={errors.password?.message}
            />

            {responseError && (
              <div className="text-red-500 text-sm text-wrap text-center">
                <ErrorMessage
                  errors={{ authError: { message: responseError } }}
                  name="authError"
                />
              </div>
            )}
          </div>

          <Button
            type="submit"
            className="bg-blue-400 hover:bg-blue-500 w-64 mx-auto"
            disabled={isLoading}
          >
            {isLoading ? 'Signing in...' : 'Log In'}
          </Button>
        </form>

        {/* Divider for OR */}
        <div className="flex items-center my-4 w-72">
          <div className="flex-grow w-15 border-t border-gray-300" />
          <span className="mx-4 text-gray-500">OR</span>
          <div className="flex-grow border-t border-gray-300" />
        </div>

        {/* Social Login Button (e.g. Facebook) */}
        <button
          type="button"
          onClick={() => {
            window.location.href = `${API_URL}/auth/facebook`;
          }}
          disabled={isLoading}
        >
          <div className="flex gap-3">
            <Image
              src="/icons/facebook.png"
              alt="Facebook logo"
              width={25}
              height={25}
            />
            <span className="text-blue-500">Sign in with Facebook</span>
          </div>
        </button>

        {/* Forgot password link */}
        <button type="button" className="text-gray-500">
          Forgot password?
        </button>
      </div>

      {/* Sign-up link */}
      <div className="flex flex-col max-w-xs w-full items-center border border-gray-300 gap-3 pb-1 bg-white">
        <span className="text-gray-500">Don&#39;t have an account?</span>
        <Link href="/sign-up" className="text-blue-500">
          Sign up
        </Link>
      </div>
    </div>
  );
}
