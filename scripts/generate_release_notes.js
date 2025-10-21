const { execSync } = require('child_process');
const fetch = require('node-fetch');

(async () => {
  try {
    const commits = execSync('git log --pretty=format:"%h %s" -n 10').toString();
    console.log('--- RELEASE NOTES ---');
    if (!process.env.OPENAI_API_KEY) {
      console.log('Demo release notes:');
      console.log('- Feature: Initial app');
      console.log('- Fix: none (demo)');
      console.log('- Note: No LLM key configured');
    } else {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [{ role: 'user', content: `Summarize release notes from: ${commits}` }]
        })
      });
      const data = await res.json();
      console.log(data.choices[0].message.content);
    }
  } catch (e) {
    console.error(e);
  }
})();
