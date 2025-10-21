const fetch = require("node-fetch");
const fs = require("fs");

(async () => {
  const apiKey = process.env.OPENAI_API_KEY;
  const logs = fs.readFileSync("deploy_log.txt", "utf8");

  const prompt = `The deployment failed with these logs:\n${logs}\n\nSuggest a rollback command and reason.`;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }]
    })
  });

  const data = await response.json();
  const suggestion = data.choices?.[0]?.message?.content || "No suggestion generated.";
  fs.writeFileSync("rollback_output.txt", suggestion);
  console.log("🧠 AI Rollback Suggestion:");
  console.log(suggestion);
})();
