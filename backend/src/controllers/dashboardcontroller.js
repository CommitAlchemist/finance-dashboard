import {
  amountSummaryService,
  categorySummaryService,
  recentActivityService,
  monthlyTrendsService,
} from "../services/dashboardservice.js";

export const amountSummary = async (req, res) => {
  try {
    const data = await amountSummaryService();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const categorySummary = async (req, res) => {
  try {
    const data = await categorySummaryService();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const recentActivity = async (req, res) => {
  try {
    const records = await recentActivityService();
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const monthlyTrends = async (req, res) => {
  try {
    const data = await monthlyTrendsService();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
