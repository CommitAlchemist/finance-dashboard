import { Record } from "../models/recordmodel.js";

export const createRecordService = async (body, user) => {
  const record = await Record.create({
    ...body,
    user: user.id,
  });
  return record;
};
export const getRecordsService = async (query, user) => {
  const {
    type,
    category,
    startDate,
    endDate,
    page = 1,
    limit = 10,
    offset,
  } = query;
  let filter = {};
  if (user.role != "admin") {
    filter.user = user.id;
  }
  if (type) filter.type = type;
  if (category) filter.category = category;
  if (startDate && endDate) {
    filter.date = {
      $gte: new Date(startDate),
      $lte: new Date(endDate),
    };
  }
  let limitNumber = Number(limit);
  let skip;
  if (offset !== undefined) {
    skip = Number(offset);
  } else {
    const pageNumber = Number(page) || 1;
    skip = (pageNumber - 1) * limitNumber;
  }
  const records = await Record.find(filter)
    .skip(skip)
    .limit(limitNumber)
    .sort({ createdAt: -1 });
  const total = await Record.countDocuments(filter);

  return { records, total, skip, limitNumber, pageNumber: Number(page) || 1 };
};
export const updateRecordService = async (id, body) => {
  const record = await Record.findByIdAndUpdate(id, body, { new: true });
  return record;
};

export const deleteRecordService = async (id) => {
  await Record.findByIdAndDelete(id);
};
