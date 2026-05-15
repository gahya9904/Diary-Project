const express = require('express');
const router = express.Router();
const { analyzeDiary } = require('../services/openai');
const { saveDiaryEntry, getRecentDiaries } = require('../services/supabase');

// POST /api/diary - Save and analyze diary
router.post('/diary', async (req, res, next) => {
  try {
    const { content } = req.body;

    if (!content || content.trim().length < 10) {
      return res.status(400).json({ error: '일기 내용을 10자 이상 입력해주세요.' });
    }

    // 1. Analyze with AI
    const analysisResults = await analyzeDiary(content);

    // 2. Save to Database
    const savedEntry = await saveDiaryEntry({
      content,
      ...analysisResults
    });

    res.status(201).json(savedEntry);
  } catch (error) {
    next(error);
  }
});

// GET /api/diaries - Get recent 7 diaries
router.get('/diaries', async (req, res, next) => {
  try {
    const diaries = await getRecentDiaries();
    res.json(diaries);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
