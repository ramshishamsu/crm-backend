import Case from "../models/Case.js";

// CREATE CASE
export const createCase = async (req, res) => {
  try {
    const newCase = await Case.create({
      ...req.body,
      created_at: new Date()
    });
    res.status(201).json(newCase);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET ALL CASES
export const getCases = async (req, res) => {
  try {
    const cases = await Case.find();
    res.json(cases);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE CASE
export const updateCase = async (req, res) => {
  try {
    const updatedCase = await Case.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updatedCase);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
