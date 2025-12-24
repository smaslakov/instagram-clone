import * as Joi from 'joi';

export const validationSchema = Joi.object({
  POSTGRES_DATABASE_URL: Joi.string().uri().required(),
});
