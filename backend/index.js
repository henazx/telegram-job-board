require('dotenv').config({ path: '../.env' });
const axios = require('axios');
const { parseJobFromMessage } = require('./parser');
const { saveJob } = require('./saver');

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const BASE_URL = `https://api.telegram.org/bot${BOT_TOKEN}`;

const channels = [
  '@EthioJobsOfficial',
  '@ethiojobs',
  '@ethiojobs03',
  '@ethio_job1'

];

async function fetchAndProcess() {
  console.log('Starting full job fetch...');

  for (const channel of channels) {
    try {
      console.log(`Processing ${channel}...`);
      const response = await axios.get(`${BASE_URL}/getUpdates`);
      const messages = response.data.result;

      if (!messages || messages.length === 0) {
        console.log(`No new messages from ${channel}`);
        continue;
      }

      for (const update of messages) {
        const text = update.message?.text;
        if (!text) continue;

        const parsed = await parseJobFromMessage(text);
        if (!parsed || parsed.is_job === false) continue;

        await saveJob(parsed, channel);
      }

    } catch (error) {
      console.error(`Error processing ${channel}:`, error.message);
    }
  }

  console.log('All done!');
}

fetchAndProcess();