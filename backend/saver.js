require('dotenv').config({ path: '../.env' });
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.REACT_APP_SUPABASE_URL,
  process.env.REACT_APP_SUPABASE_KEY
);

async function saveJob(jobData, channel) {
  try {
    const { data, error } = await supabase
      .from('jobs')
      .insert([{
        title: jobData.title,
        company: jobData.company,
        location: jobData.location,
        salary: jobData.salary,
        deadline: jobData.deadline,
        description: jobData.description,
        skills: jobData.skills,
        channel: channel,
        apply_link: jobData.apply_link,
        apply_type: jobData.apply_type,
        posted_date: new Date().toISOString().split('T')[0]
      }]);

    if (error) {
      console.error('Save error:', error.message);
      return false;
    }

    console.log('Job saved:', jobData.title);
    return true;

  } catch (error) {
    console.error('Saver error:', error.message);
    return false;
  }
}

async function testSaver() {
  const testJob = {
    title: 'Software Engineer',
    company: 'TechCorp Ethiopia',
    location: 'Addis Ababa',
    salary: 'ETB 35,000/month',
    deadline: 'June 30, 2026',
    description: 'We are hiring a Software Engineer!',
    skills: 'JavaScript, React, Node.js',
    apply_link: 'https://techcorp.com/jobs/123'
  };

  console.log('Testing saver...');
  const result = await saveJob(testJob, '@EthioJobsOfficial');
  console.log('Save result:', result ? 'Success!' : 'Failed');
}

testSaver();

module.exports = { saveJob };