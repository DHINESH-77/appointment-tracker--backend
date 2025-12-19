import express from "express";
import {
    createDiaryEntry,
    getDiaryEntries,
    getDiaryEntryById,
    updateDiaryEntry,
    deleteDiaryEntry,
    searchDiaryEntries,
    filterDiaryEntriesByMood,
    filterDiaryEntriesByDateRange,
    getEntriesOnThisDay
} from "../Controller/diaryController.js";

const router = express.Router();

router.post("/", createDiaryEntry);
router.get("/", getDiaryEntries);
router.get("/search", searchDiaryEntries);
router.get("/filter/mood", filterDiaryEntriesByMood);
router.get("/filter/date", filterDiaryEntriesByDateRange);
router.get("/onthisday", getEntriesOnThisDay);
router.get("/:id", getDiaryEntryById);
router.put("/:id", updateDiaryEntry);
router.delete("/:id", deleteDiaryEntry);

export default router;