require('dotenv').config({ path: '../.env' });
const { TelegramClient } = require('telegram');
const { StringSession } = require('telegram/sessions');
const input = require('input');
const { parseJobFromMessage } = require('./parser');
const { saveJob } = require('./saver');

const apiId = parseInt(process.env.TELEGRAM_API_ID);
const apiHash = process.env.TELEGRAM_API_HASH;
const phone = process.env.TELEGRAM_PHONE;
const channels = [
  '@Ethiojobshubs',
  '@ethiojobs03',
  '@ethio_job1'
];
async function fetchFromChannels() {
  const session = new StringSession(process.env.TELEGRAM_SESSION || '');
  const client = new TelegramClient(session, apiId, apiHash, {
    connectionRetries: 5
  });

  console.log('Connecting to Telegram...');

  await client.start({
    phoneNumber: async () => phone,
    phoneCode: async () => await input.text('Enter the code you received on Telegram: '),
    onError: (err) => console.log('Error:', err)
  });

  console.log('Connected! Saving session...');
  const sessionString = client.session.save();
  console.log('SESSION STRING (save this!):', sessionString);

  let totalSaved = 0;

  for (const channel of channels) {
    try {
      console.log(`\nFetching from ${channel}...`);
      const messages = await client.getMessages(channel, { limit: 10 });

      for (const message of messages) {
        if (!message.text || message.text.length < 50) continue;

        const parsed = await parseJobFromMessage(message.text);
        if (!parsed || parsed.is_job === false) {
          console.log('Not a job post, skipping...');
          continue;
        }

        const saved = await saveJob(parsed, channel);
        if (saved) totalSaved++;
      }

      console.log(`Done with ${channel}`);
    } catch (err) {
      console.error(`Error with ${channel}:`, err.message);
    }
  }

  console.log(`\nFinished! Saved ${totalSaved} jobs total.`);
  await client.disconnect();
}

fetchFromChannels();