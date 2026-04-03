import { Record } from "../models/recordmodel.js";

export const createRecord = async (req, res) => {
  try {
    const record = await Record.create({
      ...req.body,
      user: req.body.id,
    });
    res.status(201).json(record);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const getRecords = async (req, res) => {
  try {
    const { type, category, startDate, endDate } = req.query;
    let filter = {};
    if (type) filter.type = type;
    if (category) filter.category = category;
    if (startDate & endDate) {
      filter.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      };
    }
    const record = await Record.find(filter);
    res.json(record);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const updateRecord = async (req, res) => {
  try {
    const record = await Record.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(record);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteRecord = async (req, res) => {
  try {
    await Record.findByIdAndDelete(req.params.id);
    res.json({ message: "Record deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
