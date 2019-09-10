const boom = require('@hapi/boom');

export const notFoundHandler = (req, res) => {
  const {
    output: { statusCode, payload }
  } = boom.notFound();
  res.status(statusCode).json(payload);
};
