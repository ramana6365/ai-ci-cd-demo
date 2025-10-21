const fetch = require("node-fetch");
const fs = require("fs");

async function generateRollbackSuggestion() {
  const lastCommitMessage = process.env.LAST_COMMIT_MESSAGE || "No commit message found";
  const openaiApiKey = process.env.OPENAI_API_KEY;

  if (!openaiApiKey) {
    console.error("❌ Missing OpenAI API key");
    process.exit(1);
  }

  const prompt = `Based on the last commit message: "${lastCommitMessage}", suggest if a rollback is needed and why.`;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${openaiApiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    }),
  });

  const data = await response.json();
  const suggestion = data.choices?.[0]?.message?.content || "No suggestion generated.";

  fs.writeFileSync("rollback_suggestion.txt", suggestion);
  console.log("✅ Rollback suggestion generated successfully!");
}

generateRollbackSuggestion().catch((err) => {
  console.error("❌ Error generating rollback suggestion:", err);
  process.exit(1);
});
