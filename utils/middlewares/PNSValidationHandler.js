const boom = require('@hapi/boom');

const validate = () => {
  return false;
};

export const validationHandler = (schema, check = 'body') => (
  req,
  res,
  next
) => {
  const error = validate(req[check], schema);
  error ? next(boom.badRequest(error)) : next();
};
