import Joi from 'joi';

export const loginDto = Joi.object({
  email: Joi.string().email().required().messages({
    'string.base': `"email" should be a type of 'string'`,
    'string.email': `"email" must be a valid email`,
    'any.required': `"email" is required`,
  }),
  userId: Joi.string().uuid().required().messages({
    'string.base': `"userId" should be a type of 'string'`,
    'string.uuid': `"userId" must be a valid UUID`,
    'any.required': `"userId" is required`,
  }),
});
