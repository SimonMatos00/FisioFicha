import Joi from 'joi';

const schema = Joi.object({
  NODE_ENV: Joi.string().valid('development', 'production', 'test').default('development'),
  PORT: Joi.number().integer().min(1).max(65535).default(3000),
  FRONTEND_URL: Joi.string().uri({ scheme: ['http', 'https'] }).custom((value, helpers) => {
    const url = new URL(value);
    if (!url.hostname || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
      return helpers.error('any.invalid');
    }
    return url.origin;
  }).required(),
  DATABASE_URL: Joi.string().uri({ scheme: ['postgresql', 'postgres'] }).custom((value, helpers) => {
    const url = new URL(value);
    return url.hostname && url.pathname.length > 1 ? value : helpers.error('any.invalid');
  }).required(),
  SESSION_SECRET: Joi.string().min(32).pattern(/\S/).required(),
  SESSION_TTL: Joi.number().integer().positive().default(3600),
});

export function validateEnv(input: Record<string, unknown>) {
  const { error, value } = schema.validate(input, { abortEarly: false, stripUnknown: true });
  if (error) {
    const keys = new Set(error.details.map((detail) => detail.path[0]));
    throw new Error('Configura??o inv?lida ou ausente: ' + [...keys].join(', '));
  }
  return value;
}
