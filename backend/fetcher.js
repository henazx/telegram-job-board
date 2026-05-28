require('dotenv').config({ path: '../.env' });
const axios = require('axios');

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const BASE_URL = `https://api.telegram.org/bot${BOT_TOKEN}`;

const channels = [
  '@EthioJobsOfficial',
  '@ethiojobs',
  '@AddisJobsET'
];

async function getChannelMessages(channelUsername) {
  try {
    const response = await axios.get(`${BASE_URL}/getUpdates`);
    console.log(`Fetching from ${channelUsername}...`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching from ${channelUsername}:`, error.message);
    return null;
  }
}

async function fetchAllChannels() {
  console.log('Starting job fetch...');
  console.log('Bot Token found:', BOT_TOKEN ? 'Yes' : 'No');
  
  for (const channel of channels) {
    const messages = await getChannelMessages(channel);
    console.log(`${channel}:`, messages ? 'Connected' : 'Failed');
  }
  
  console.log('Fetch complete!');
}

fetchAllChannels();