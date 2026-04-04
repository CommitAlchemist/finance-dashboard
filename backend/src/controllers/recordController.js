import {
  createRecordService,
  getRecordsService,
  updateRecordService,
  deleteRecordService,
} from "../services/recordservice.js";

export const createRecord = async (req, res) => {
  try {
    const record = await createRecordService(req.body, req.user);
    res.status(201).json(record);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const getRecords = async (req, res) => {
  try {
    const { records, total, skip, limitNumber, pageNumber } =
      await getRecordsService(req.query, req.user);
    res.set("X-Total-Count", total);
    res.set("X-Limit", limitNumber);
    res.set("X-Offset", skip);
    res.json({
      total,
      page: pageNumber,
      pages: Math.ceil(total / limitNumber),
      records,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const updateRecord = async (req, res) => {
  try {
    const record = await updateRecordService(req.params.id, req.body);
    res.json(record);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const deleteRecord = async (req, res) => {
  try {
    await deleteRecordService(req.params.id);
    res.json({ message: "Record deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
