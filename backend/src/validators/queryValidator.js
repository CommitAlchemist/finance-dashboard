import Joi from "joi";

export const recordQuerySchema = Joi.object({
  type: Joi.string().valid("income", "expense"),
  category: Joi.string(),
  startDate: Joi.date(),
  endDate: Joi.date(),
  page: Joi.number().min(1),
  limit: Joi.number().min(1).max(100),
  offset: Joi.number().min(0),
});
