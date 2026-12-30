UGONNA CLINTON NWAGBO WEBSITE — REVISED STRUCTURE

WHAT CHANGED
- The homepage now shows your introduction, portrait and direct email contact only.
- All other sections are behind the MENU icon.
- The menu opens Home, About, Published Work, Journal, Recognition, Experience and Contact.
- The public wordmark is Aham_bu_Ugonna.
- The biography uses natural punctuation and avoids dash-heavy descriptions.
- The Journal page reads entries from posts.json.

PUBLISHING NEW STORIES
This package includes a starter editor at /admin, powered by Decap CMS. It is NOT ready to use until the website is connected to a GitHub repository. The admin configuration currently contains YOUR_GITHUB_USERNAME as a placeholder.

To activate the editor, the site needs to be moved from manual Netlify Drop uploads to a GitHub repository connected to Netlify. Then the repository name in admin/config.yml must be updated. GitHub authentication must also be configured for Decap CMS. Once configured, you can visit yoursite.netlify.app/admin, sign in, and add stories through an editor instead of changing the site files manually.

The Journal currently displays the sample entries in posts.json. They are examples linking to already published work. New original stories can be added through the editor after setup.

PREVIEW
Open index.html in a browser. Keep all HTML files, styles.css, script.js, journal.js, posts.json, admin folder and assets folder together.

DEPLOY
Upload the contents of this folder to Netlify for a preview. For the /admin editor to work, complete the GitHub and Netlify connection steps above first.
