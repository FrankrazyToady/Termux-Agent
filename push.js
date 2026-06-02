const simpleGit = require("simple-git");

async function push() {
  const git = simpleGit();

  await git.add(".");
  await git.commit(`AI Update ${new Date().toISOString()}`);

  await git.push("origin", "main");

  console.log("Pushed to GitHub");
}

push().catch(console.error);
