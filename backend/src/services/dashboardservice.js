import { Record } from "../models/recordmodel.js";

//totalIncome, totalExpense, netBalance
export const amountSummaryService = async () => {
  const data = await Record.aggregate([
    {
      $group: {
        _id: "$type",
        total: { $sum: "$amount" },
      },
    },
  ]);
  let totalIncome = 0;
  let totalExpense = 0;
  data.forEach((item) => {
    if (item._id === "income") totalIncome = item.total;
    if (item._id === "expense") totalExpense = item.total;
  });
  return {
    totalIncome,
    totalExpense,
    netBalance: totalIncome - totalExpense,
  };
};
//category-wise total

export const categorySummaryService = async () => {
  const data = await Record.aggregate([
    {
      $group: {
        _id: {
          category: "$category",
          type: "$type",
        },
        total: { $sum: "$amount" },
      },
    },
  ]);
  return data;
};

//recent Activity
export const recentActivityService = async () => {
  const records = await Record.find().sort({ createdAt: -1 }).limit(5);
  return records;
};

//
export const monthlyTrendsService = async () => {
  const data = await Record.aggregate([
    {
      $group: {
        _id: {
          month: { $month: "$date" },
          year: { $year: "$date" },
          type: "$type",
        },
        total: { $sum: "$amount" },
      },
    },
    { $sort: { "_id.year": 1, "_id.month": 1 } },
  ]);
  return data;
};
