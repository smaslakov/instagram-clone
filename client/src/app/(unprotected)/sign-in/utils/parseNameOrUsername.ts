export const parseEmailOrUsername = (emailOrUsername: string) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isEmail = emailRegex.test(emailOrUsername);

  return { [isEmail ? 'email' : 'username']: emailOrUsername };
};
