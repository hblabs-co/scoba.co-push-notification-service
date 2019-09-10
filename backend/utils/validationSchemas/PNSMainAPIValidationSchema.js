const joi = require('@hapi/joi');

export const testEnpointID = joi
  .string()
  .regex(/^[0-9a-fA-F]{24}$/)
  .required();
export const testEnpointTitle = joi
  .string()
  .max(80)
  .required();
export const testEnpointSource = joi
  .string()
  .uri()
  .required();
export const testEnpointTags = joi.array().items(joi.string().max(50));

export const testEndpointSchema = {
  userID: testEnpointID,
  title: testEnpointTitle,
  source: testEnpointSource,
  tags: testEnpointTags
};
