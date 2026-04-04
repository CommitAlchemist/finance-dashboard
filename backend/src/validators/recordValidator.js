import Joi from "joi";
export const createRecordSchema = Joi.object({
  amount: Joi.number().positive().required(),
  type: Joi.string().valid("income", "expense").required(),
  category: Joi.string().required(),
  date: Joi.date().required(),
  note: Joi.string().allow(""),
});

export const updateRecordSchema = Joi.object({
  amount: Joi.number().positive(),
  type: Joi.string().valid("income", "expense"),
  category: Joi.string(),
  date: Joi.date(),
  note: Joi.string(),
});
