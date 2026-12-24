# Guides: accounts, connectors and tokens

Every sign-in this repo can use: who needs it, how to get it, where it is kept, how to test it, how to renew it.
Set up only the ones for the work you do. Phones have their own guides (`guides-android.md`, `guides-ios.md`), and
the hub's keys are in `guides.md` › *hub*.

**Rules for all of them**

- You sign in and you paste tokens. The agent opens the page or gives the command. It never asks for a password or a
  token in chat, and never prints one.
- Nothing here goes into the repo: treat everything committed as readable by anyone. `node scripts/pr-check.ts` looks
  for credentials before a push.
- `node scripts/capabilities.ts` says whether a token or a server entry is **present**, not whether it still works. Its
  「not checked here」 lines name what to test with this guide.

## Which ones you need

| For | Needed | Helps |
|---|---|---|
| Tables from a spec | nothing (PDF-only works) | Figma servers, Atlassian |
| Live Jira inspection | Atlassian for the ticket, Jira in the browser for attachments | Pasted text and links for an offline summary |
| Figma changes | `figma-design` for Design, `figma-pm` for PM and MX | |
| Saved run analysis, replay previews, credit estimates and offline Android strings | No sign-in | |
| Runs on a phone | the phone's set-up; company OneDrive in the browser pane when the build comes from a TR's folder | |
| Drafting and filing eBugs, known bugs | eCL token | |
| QA Reports; filing on an old-ASP TR | eCL token, and eCL in the browser pane | |
| Design check, full Figma data | Figma `figma-design` server | Figma REST token (the default route of the full data read) |
| AT results on the Dashboard | ReportPortal key where the suite reports there | Jenkins token, only if Jenkins asks for a sign-in |
| Crash rates | iDelphiva connector | |
| Weekly CS report | nothing (hand over the mail as a file) | a mail connector |
| Sending a PM question to Knowledge Center | Knowledge Center account and token | |
| Getting the repo, pushing changes | GitHub (to push) | |

Not needed: Google connectors (the team's sheets are read from their shared links), and the read-only eCL MCP
connector (the scripts use the eCL token; `ebug-tr-filer/references/if3_api.md` › *The MCP server* says how they differ).

## GitHub

- **Get it**: an SSH key on your GitHub account (`ssh-keygen -t ed25519`, then GitHub › Settings › SSH and GPG keys ›
  New SSH key, and paste the `.pub` file). Ask the repo's owner for write access, or fork it.
- **Test**: `ssh -T git@github.com` greets you by account name. In the repo, `git fetch` ends without an error.
- **When it stops**: with two GitHub accounts on one computer, each needs its own `Host` entry in `~/.ssh/config`, and
  the repo's remote must name the right one (`git remote -v`).

## eCL API token

- **Get it**: sign in at <https://ecl.cyberlink.com/sso/mgm/tokenPage> and copy your token. Use your own: it reads
  every ticket in scope, with no permission filter, so treat what it returns as confidential.
- **Keep it** in `~/.ecl_token` (or `ECL_TOKEN` for one session). With the token copied, this saves it from the
  clipboard, replacing an earlier one:

  ```bash
  pbpaste | tr -d '[:space:]' > ~/.ecl_token && chmod 600 ~/.ecl_token
  ```

  Windows (PowerShell): `(Get-Clipboard).Trim() | Set-Content -NoNewline $HOME\.ecl_token`.
- **Test** (reads one ticket, changes nothing; the product's eCL name is in its `product.json`):

  ```bash
  python3 .claude/skills/ebug-tr-filer/scripts/ecl_query.py bugs --product "<eCL product name>" --limit 1
  ```

  A ticket line means it works. 「401 Request Unauthorized」 means invalid or expired.
- **Renew**: get a new one from the same page and save it again.
- The name on a filed ticket (Creator) is set separately from the token: `ebug-tr-filer` checks it before filing.

## Figma: the two MCP servers

- **Accounts**: `figma-design` signs in as the team's Design account and `figma-pm` as its PM account. README › Setup 5
  names both. They are shared: ask the team for access. The repo's `.mcp.json` already defines the servers.
- **Sign in** (once per computer, in the terminal version of Claude Code; in the desktop app say "sign in the Figma
  servers" and the agent opens that terminal):
  1. Desktop app only: disconnect the claude.ai Figma connector (claude.ai › Settings › Connectors), so reads never go
     through the wrong account.
  2. In the repo folder run `claude`, and approve `figma-design` and `figma-pm` when asked.
  3. `/mcp` › `figma-design` › **Authenticate**, as the Design account.
  4. `/mcp` › `figma-pm` › **Authenticate**. Switch account on Figma's page first, or use a private window.
  5. `/exit`, then start a new desktop session: one already open does not see them.
- **Test** the servers used by the task with `whoami` in the active agent. For Design alone, check `figma-design`.
  When using both servers, each must name its own account. The same account twice means step 4 did not switch.
- **Renew**: an expired sign-in is steps 2–5 again. README › Setup 5 has the Codex commands and the CLI's path.

## Figma REST token

- **Get it**: on figma.com as the **Design account** › Settings › Security › Personal access tokens, create one with
  **File content: Read-only** and nothing else. Note the expiry date it shows.
- **Keep it** in the macOS keychain (the command asks for the token without showing it, and replaces an earlier one):

  ```bash
  security add-generic-password -U -a "$USER" -s com.cyberlink.figma-retrieval -w
  ```

  Elsewhere: `~/.spec-agent-v2/figma-token` (`chmod 600`), or `FIGMA_TOKEN` for one session.
- **Test** (keychain; the token is not shown):

  ```bash
  security find-generic-password -a "$USER" -s com.cyberlink.figma-retrieval -w | sed 's/.*/header = "X-Figma-Token: &"/' | curl -s -K - https://api.figma.com/v1/me
  ```

  **「Invalid scope: ["file_content:read"]」 is the right answer**: the token is live and has only the scope it should.
  「Invalid token」 or an expiry message means make a new one.
- **Renew**: create a new one the same way, save it again, and delete the old one on figma.com.
- Without it, ask for the `use_figma`-only route.

## Atlassian (Jira)

- **Get it**: your own Atlassian account with access to the company site. `.mcp.json` already defines the server. It is
  used read-only unless you ask for a change in chat.
- **Sign in**:
  1. Disconnect the old claude.ai Atlassian connector if you have it (claude.ai › Settings › Connectors).
  2. In the repo folder run `claude`, and approve `atlassian`.
  3. `/mcp` › `atlassian` › **Authenticate**, and **allow the company site** on the consent page.
  4. `/exit`, then start a new desktop session.
- **Test**: ask "List the Atlassian sites you can reach". The company site must be listed.
- **When it stops**: 「isn't explicitly granted」 means the site was not allowed in step 3: authenticate again.
- A ticket's **attachments** are not in the server's reply: the agent downloads them in the browser pane, where you sign
  in to Jira once.
- Without it, paste the ticket's text and links. README › Setup 5b has the Codex commands.

## Jenkins and ReportPortal

- **Get it**: ReportPortal › your avatar › Profile › API Keys › Generate. Jenkins › your user › Configure › API Token,
  only if Jenkins asks for a sign-in (the example file says whether the team's does).
- **Keep it** in `config/at-credentials.json`, git-ignored. This makes it from the template and never overwrites one you
  have. Fill it in with an editor, one entry per server address:

  ```bash
  cp -n config/at-credentials.example.json config/at-credentials.json; chmod 600 config/at-credentials.json
  ```

- **Test the ReportPortal keys**, on the company network (prints each address and its answer, never a key):

  ```bash
  node -e 'const c=JSON.parse(require("fs").readFileSync("config/at-credentials.json")).reportportal;for(const[o,v]of Object.entries(c))fetch(o+"/api/users",{headers:{Authorization:"Bearer "+v.token},signal:AbortSignal.timeout(8000)}).then(r=>console.log(o,r.status),e=>console.log(o,e.message))'
  ```

  200 works. 401 is a wrong or expired key. A time-out is the network, not the key.
- **Test one table end to end** (Jenkins too; it reads results and starts no job):
  `node scripts/regression.ts <product>/<feature> <platform> --refresh`. 「refused the sign-in」 names the entry to fix.
  Without a table it reads every suite, which takes minutes.
- **Renew**: generate a new key on the same page, replace it in the file, and revoke the old one.

## iDelphiva connector (crash rates)

- **Get it**: your account must be on iDelphiva's user list. The connection details are in the team's
  「iDelphiva 使用指南」. The repo has no link to it: ask the person who runs iDelphiva, or the QA lead, for both.
- **Connect**: Claude Desktop › Customize › Connectors. Pick it from the organization's connectors when it is listed,
  else add it as a custom connector with the guide's details. Sign in with eCL, then start a new conversation. A client
  secret is typed by you into that form only.
- **Test**: ask "Show my Athena quota". It answers with your account and today's allowance, and scans nothing.
- **When it stops**: reconnect it on the same page. A refused table is a permission of your account, not a broken
  connection.

## Mail connector (weekly CS report, optional)

- **Connect**: Claude Desktop › Customize › Connectors › the one for your mailbox (Microsoft 365 for Outlook), and sign
  in. Your organization may need to approve it first.
- **Test**: ask "Find the newest mail with the subject <report's subject>" (`node scripts/cs.ts` prints the subjects).
- Finding nothing usually means your mailbox is not on the report's list. Have it forwarded, or hand over the mail as a
  file: then no connector is needed.

## Knowledge Center (sending a PM question)

- A dry run needs none of this.
- **Get it**: a Knowledge Center account for your company email, its token, and access to the product's project
  (`kc_project` in `product.json`). The repo does not record where tokens are issued: ask the Knowledge Center
  administrator.
- **Keep it** nowhere in this repo: the script asks for the email and the token each time, in your own terminal, and
  saves neither. Never paste them in chat.
- **Test**, on the company network (sends no question):

  ```bash
  node scripts/kc-pm.ts <product>/<feature> <platform> --check
  ```

- 「Server certificate not trusted」: get the certificate's SHA-256 fingerprint from IT and add
  `--it-sha256 <fingerprint>`. Never take the fingerprint from the server itself.

## Sign-ins in the browser pane

The desktop app's browser pane keeps its own sign-ins, apart from your Chrome. The agent opens the page, you sign in
once, and it goes on from there.

| Site | Used for |
|---|---|
| eCL | filing on an old-ASP TR, the 「Create QA Report」 form |
| Company OneDrive (Microsoft account) | the build in a TR's shared folder |
| Jira | a ticket's attachments |
| Figma | copying a board's link for a `Spec Link:` |

- **Test**: ask the agent to open the page. A sign-in page means it is your turn.
- Check the **name eCL shows** before anything is filed: tickets filed in the pane carry it.
