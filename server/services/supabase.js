const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

/**
 * Saves a diary entry to Supabase.
 * @param {Object} data - Diary entry data including content, analysis results, etc.
 * @returns {Promise<Object>} - The saved entry.
 */
async function saveDiaryEntry(data) {
  const { content, emotionScores, keywords, summary, comfortMessage } = data;

  const { data: insertedData, error } = await supabase
    .from('diary_entries')
    .insert([
      {
        content,
        emotion_data: emotionScores,
        keywords,
        summary,
        comfort_message: comfortMessage,
        created_at: new Date().toISOString(),
      },
    ])
    .select();

  if (error) {
    console.error('Supabase Insert Error:', error);
    throw new Error('데이터 저장 중 오류가 발생했습니다.');
  }

  return insertedData[0];
}

/**
 * Fetches recent 7 diary entries from Supabase.
 * @returns {Promise<Array>} - List of recent diary entries.
 */
async function getRecentDiaries() {
  const { data, error } = await supabase
    .from('diary_entries')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(7);

  if (error) {
    console.error('Supabase Fetch Error:', error);
    throw new Error('데이터 조회 중 오류가 발생했습니다.');
  }

  // Sort by created_at ascending for the graph
  return data.reverse();
}

module.exports = {
  saveDiaryEntry,
  getRecentDiaries,
};
