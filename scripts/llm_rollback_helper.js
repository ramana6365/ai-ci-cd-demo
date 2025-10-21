const fs = require('fs');
const fetch = require('node-fetch');

(async () => {
  const logs = fs.existsSync('deploy.log') ? fs.readFileSync('deploy.log','utf8') : 'Simulated deploy fail';
  console.log('--- LLM ROLLBACK SUGGESTIONS ---');
  if (!process.env.OPENAI_API_KEY) {
    console.log('Demo rollback suggestions:');
    console.log('1) Diagnosis: simulated failure');
    console.log('2) Rollback: docker tag mydemo:prev mydemo:current');
    console.log('3) Verify: curl http://localhost:3000/health');
  } else {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [{ role: 'user', content: `Deployment failed. Logs:\n${logs}\nSuggest rollback.` }]
      })
    });
    const data = await res.json();
    console.log(data.choices[0].message.content);
  }
})();
