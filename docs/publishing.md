# Publishing runs to the website

The website (https://agentic-strategic-asset-allocation.github.io/agentic-strategic-asset-allocation/)
shows the Showcase for the runs you switch on. It updates itself from GitHub, so
there is nothing to upload by hand. This page has two parts: a one-time setup, and what to do each
time you have a new run.

## One-time setup (about 15 minutes)

These steps use the Terminal app once. You will not need it again for publishing. On a Mac,
open it from Applications → Utilities → Terminal. Copy each line into it and press Return.

1. **Install uv**, the tool that runs the project:

   ```bash
   curl -LsSf https://astral.sh/uv/install.sh | sh
   ```

   Then close Terminal and open it again.

2. **Install Git and the GitHub app for the Terminal.** Git comes with Apple's developer tools,
   and a window offers to install them the first time it is needed:

   ```bash
   git --version
   ```

   For the GitHub app, download the macOS installer from <https://cli.github.com> and open it.

3. **Sign in to GitHub** (you need a GitHub account with access to the repository):

   ```bash
   gh auth login
   ```

   Choose *GitHub.com*, then *HTTPS*, then *Login with a web browser*, and follow the browser.

4. **Download the project** into your home folder:

   ```bash
   gh repo clone agentic-strategic-asset-allocation/agentic-strategic-asset-allocation ~/agentic-saa
   cd ~/agentic-saa && uv run saa-data build-history
   ```

   The second line prepares the market history from the public data that comes with the project.

5. **Add your Anthropic API key**, which the agents need to make a run. Copy `.env.example` to
   `.env` in the project folder and put the key after `ANTHROPIC_API_KEY=`.

## Each time you have a new run

1. **Make the run.** In Terminal:

   ```bash
   cd ~/agentic-saa
   uv run saa-run --as-of 2027-03-31 --run-id march-2027
   ```

   Use the date the run should look from, and any short name without spaces as the run id.

2. **Open the Showcase.** Double-click **Open Showcase.command** in the project folder. On
   Windows it is **Open Showcase.bat**. Your browser opens the Showcase with every run on this
   computer, including the new one. Keep the small window that opened alongside it.

3. **Choose what the website shows.** Click **Runs on the website** at the top right.
   - Switch a run **on** to show it on the website, or **off** to take it down.
   - Click a name to rename it. Leave it empty for an automatic name such as "March 2027".
   - A run that cannot be published says why, for example if it did not finish.

4. **Press Publish to the website.** After a minute the panel says it was sent, with a link to
   follow it on GitHub. The website updates by itself a few minutes later.

Switching runs on or off only changes this computer until you press Publish.

## What the website will not show

Publishing refuses, before anything is sent:
- a run that did not finish;
- a run made without the AI agents (`--no-llm`);
- any file in a run folder that is not one of the run's own JSON or Markdown files.

The website never shows costs. Its market history charts are built from public data only:
licensed CRSP data may not be published, even though the agents use it (decision 84).

## For the repository owner

The website is built by `.github/workflows/site.yml` on every push to `main`, and checked on every
pull request. A publish is a pull request from a `publish/...` branch. It merges by itself once the
`check` job passes, provided:
- *Settings → General → Allow auto-merge* is on;
- `main` has a ruleset requiring the `check` status.

Without those, merge the pull request yourself. See decision 85.
