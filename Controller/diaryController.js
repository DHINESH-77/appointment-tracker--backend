import Diary from "../module/diary.js";

// Create a new diary entry
export const createDiaryEntry = async (req, res) => {
    try {
        const { title, content, mood, tags } = req.body;
        const newEntry = new Diary({ title, content, mood, tags });
        await newEntry.save();
        res.status(201).json(newEntry);
    } catch (error) {
        res.status(500).json({ message: "Error creating diary entry", error: error.message });
    }
};

// Get all diary entries
export const getDiaryEntries = async (req, res) => {
    try {
        const entries = await Diary.find().sort({ date: -1 });
        res.status(200).json(entries);
    } catch (error) {
        res.status(500).json({ message: "Error fetching diary entries", error: error.message });
    }
};

// Get a single diary entry by ID
export const getDiaryEntryById = async (req, res) => {
    try {
        const entry = await Diary.findById(req.params.id);
        if (!entry) {
            return res.status(404).json({ message: "Diary entry not found" });
        }
        res.status(200).json(entry);
    } catch (error) {
        res.status(500).json({ message: "Error fetching diary entry", error: error.message });
    }
};

// Update a diary entry
export const updateDiaryEntry = async (req, res) => {
    try {
        const { title, content, mood, tags } = req.body;
        const updatedEntry = await Diary.findByIdAndUpdate(
            req.params.id,
            { title, content, mood, tags },
            { new: true, runValidators: true }
        );
        if (!updatedEntry) {
            return res.status(404).json({ message: "Diary entry not found" });
        }
        res.status(200).json(updatedEntry);
    } catch (error) {
        res.status(500).json({ message: "Error updating diary entry", error: error.message });
    }
};

// Delete a diary entry
export const deleteDiaryEntry = async (req, res) => {
    try {
        const deletedEntry = await Diary.findByIdAndDelete(req.params.id);
        if (!deletedEntry) {
            return res.status(404).json({ message: "Diary entry not found" });
        }
        res.status(200).json({ message: "Diary entry deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting diary entry", error: error.message });
    }
};

// Search diary entries by title or content
export const searchDiaryEntries = async (req, res) => {
    try {
        const { q } = req.query;
        const entries = await Diary.find({
            $or: [
                { title: { $regex: q, $options: 'i' } },
                { content: { $regex: q, $options: 'i' } }
            ]
        }).sort({ date: -1 });
        res.status(200).json(entries);
    } catch (error) {
        res.status(500).json({ message: "Error searching diary entries", error: error.message });
    }
};

// Filter diary entries by mood
export const filterDiaryEntriesByMood = async (req, res) => {
    try {
        const { mood } = req.query;
        const entries = await Diary.find({ mood }).sort({ date: -1 });
        res.status(200).json(entries);
    } catch (error) {
        res.status(500).json({ message: "Error filtering diary entries by mood", error: error.message });
    }
};

// Filter diary entries by date range
export const filterDiaryEntriesByDateRange = async (req, res) => {
    try {
        const { startDate, endDate } = req.query;
        const entries = await Diary.find({
            date: {
                $gte: new Date(startDate),
                $lte: new Date(endDate)
            }
        }).sort({ date: -1 });
        res.status(200).json(entries);
    } catch (error) {
        res.status(500).json({ message: "Error filtering diary entries by date range", error: error.message });
    }
};

// Get entries from the same date in previous years
export const getEntriesOnThisDay = async (req, res) => {
    try {
        const today = new Date();
        const month = today.getMonth() + 1;
        const day = today.getDate();

        const entries = await Diary.find({
            $expr: {
                $and: [
                    { $eq: [{ $month: "$date" }, month] },
                    { $eq: [{ $dayOfMonth: "$date" }, day] },
                    { $ne: [{ $year: "$date" }, today.getFullYear()] }
                ]
            }
        }).sort({ date: -1 });

        res.status(200).json(entries);
    } catch (error) {
        res.status(500).json({ message: "Error fetching entries on this day", error: error.message });
    }
};
