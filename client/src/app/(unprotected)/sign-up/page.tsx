'use client';

import Image from 'next/image';
import { CustomInput } from '@/app/components/ui/customInput';
import { Button } from '@/app/components/ui/button';
import Link from 'next/link';
import { useForm, SubmitHandler } from 'react-hook-form';
import { ISignUpData } from '@/types/signUpForm';
import { useRouter } from 'next/navigation';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from '@/app/components/ui/dialog';
import { useState } from 'react';
import { signUp } from '@/app/(unprotected)/sign-up/api/signUp';
import { AxiosError } from 'axios';
import { API_URL } from '@/constants';

export default function SignUp() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ISignUpData>();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const router = useRouter();

  const onSubmit: SubmitHandler<ISignUpData> = async (data) => {
    const { email, password, fullName, username } = data;

    try {
      await signUp(email, username, password, fullName);
      router.push('/');
    } catch (error) {
      const submitErrorMessage =
        error instanceof AxiosError
          ? error.response?.data?.message ||
            'An error occurred during sign up. Please try again.'
          : 'An unexpected error occurred';
      setErrorMessage(submitErrorMessage);
      setIsModalOpen(true);
    }
  };

  return (
    <div className="mt-10 flex flex-col items-center gap-4">
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent>
          <DialogTitle className="text-blue-400 text-center">
            Error with sign-up
          </DialogTitle>
          <DialogDescription className="text-center">
            {errorMessage}
          </DialogDescription>
          <Button
            className="w-full bg-blue-400 hover:bg-blue-500"
            onClick={() => setIsModalOpen(false)}
          >
            Close
          </Button>
        </DialogContent>
      </Dialog>

      {/* Sign-Up Form */}
      <div className="flex flex-col max-w-xs w-full items-center border border-gray-300 gap-2 pb-5 px-8 bg-white">
        <Image
          src="/icons/logo.svg"
          alt="Logo"
          width={150}
          height={30}
          className="mt-5"
        />
        <span className="text-wrap text-gray-500 text-center">
          Sign Up to see photos and videos of your friends
        </span>
        <Button
          className="bg-blue-400 hover:bg-blue-500 w-64"
          onClick={() => {
            window.location.href = `${API_URL}/auth/facebook`;
          }}
        >
          <Image
            src="/icons/facebookWhite.svg"
            alt="facebook icon"
            width={20}
            height={20}
          />
          Sign in with Facebook
        </Button>
        <div className="flex items-center w-72">
          <div className="flex-grow w-15 border-t border-gray-300" />
          <span className="mx-4 text-gray-500">OR</span>
          <div className="flex-grow border-t border-gray-300" />
        </div>

        <form className="flex flex-col gap-3" onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col items-center gap-2">
            <CustomInput
              id="email"
              label="Email"
              type="text"
              placeholder="Enter your email"
              register={register}
              required
              error={errors.email?.message}
              validate={{
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Invalid email address',
                },
              }}
            />
            <CustomInput
              id="password"
              label="Password"
              type="password"
              placeholder="Enter your password"
              register={register}
              required
              error={errors.password?.message}
              validate={{
                minLength: {
                  value: 8,
                  message: 'Password must be at least 8 characters long',
                },
              }}
            />
            <CustomInput
              id="fullName"
              label="Full Name"
              type="text"
              placeholder="Enter your full name"
              register={register}
              required
              error={errors.fullName?.message}
            />
            <CustomInput
              id="username"
              label="Username"
              type="text"
              placeholder="Enter your username"
              register={register}
              required
              error={errors.username?.message}
            />
          </div>

          {/* Sign Up Button */}
          <Button type="submit" className="bg-blue-400 hover:bg-blue-500 w-64">
            Sign Up
          </Button>
        </form>

        <div className="flex flex-col gap-2 text-gray-500 text-center text-wrap font-normal text-xs">
          <span>
            People who use our service may have uploaded your contact
            information to Instagram.
            <Link href="/learn-more" className="text-blue-500">
              Learn More
            </Link>
            .
          </span>
          <span>
            By signing up you agree to our{' '}
            <Link href="/terms" className="text-blue-500">
              Terms
            </Link>
            ,{' '}
            <Link href="/privacy-policy" className="text-blue-500">
              Privacy Policy
            </Link>{' '}
            and{' '}
            <Link href="/cookies-policy" className="text-blue-500">
              Cookies Policy
            </Link>
            .
          </span>
        </div>
      </div>

      <div className="flex flex-col max-w-xs w-full items-center border border-gray-300 gap-1 pb-1 bg-white">
        <span className="text-gray-500">Have an account?</span>
        <Link href="/sign-in" className="text-blue-500">
          Sign in
        </Link>
      </div>
    </div>
  );
}
