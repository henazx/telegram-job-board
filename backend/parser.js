require('dotenv').config({ path: '../.env' });
const Groq = require('groq-sdk');

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

async function parseJobFromMessage(messageText) {
  try {
    const response = await groq.chat.completions.create({
     model: 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'user',
          content: `You are a job post parser. Extract job details from this Telegram message and return ONLY a JSON object with no markdown or extra text.

Message: "${messageText}"
Return this exact JSON structure:
{
  "title": "job title or null",
  "company": "company name or null",
  "location": "location or null",
  "salary": "salary info or null",
  "deadline": "deadline date in English format YYYY-MM-DD or null if not found or unclear",
  "description": "brief 1-2 sentence job description",
  "skills": "comma separated skills or null",
  "apply_link": "any URL, email, phone number, or Telegram username to apply — format as string or null",
  "apply_type": "url or email or telegram or phone or null"
}

If this message is not a job post, return: {"is_job": false}
Look carefully for any contact info, email addresses, phone numbers, Telegram usernames or links that indicate how to apply.

Important notes:
- Posts may be in Amharic or English, extract info from both languages
- Always convert dates to YYYY-MM-DD format like 2026-06-15
- For company name, look for organization or employer name
- If deadline is unclear or in Amharic calendar, return null
- If apply contact is an email, phone or telegram username extract it as apply_link`     }
      ]
    });

    const text = response.choices[0].message.content;
    const clean = text.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(clean);
    return parsed;

  } catch (error) {
    console.error('Parser error:', error.message);
    return null;
  }
}

async function testParser() {
  const testMessage = `
    We are hiring a Software Engineer!
    Company: TechCorp Ethiopia
    Location: Addis Ababa
    Salary: ETB 35,000/month
    Deadline: June 30, 2026
    Skills: JavaScript, React, Node.js
    Apply: https://techcorp.com/jobs/123
  `;

  console.log('Testing parser with sample job post...');
  const result = await parseJobFromMessage(testMessage);
  console.log('Parsed result:', JSON.stringify(result, null, 2));
}

testParser();

module.exports = { parseJobFromMessage };