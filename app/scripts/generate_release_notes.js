const fetch = require("node-fetch");

const commitMessage = process.env.GITHUB_HEAD_REF || "Sample CI commit message";

async function generateReleaseNotes() {
  const apiKey = process.env.OPENAI_API_KEY;
  const prompt = `Generate short, clear release notes for this commit message:\n\n${commitMessage}`;

  try {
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
    const notes = data.choices?.[0]?.message?.content || "No release notes generated.";
    console.log("📝 Release Notes:");
    console.log(notes);
  } catch (err) {
    console.error("Error generating release notes:", err);
  }
}

generateReleaseNotes();
