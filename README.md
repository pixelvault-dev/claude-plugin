# PixelVault for Claude

Host the images, videos and audio you work with in Claude, and get permanent links back. Ask Claude to upload a screenshot, a file or a public URL, and it returns a CDN URL and ready-to-paste Markdown for a README, pull request, issue, document or email.

This plugin adds:

- **The PixelVault connector** (`https://mcp.pixelvault.dev/mcp/oauth`): upload, list, describe and delete files, build image transform URLs (resize, crop, format conversion, compression, background removal), create time-limited signed links and password-protected share links for private files, and transcribe recordings. You sign in with your email and a six-digit code; there is no API key to paste.
- **Skills** that teach Claude the workflows: uploading and sharing media, transforming and optimizing images, preparing product photos for a store, hosting the images in an email template, moving a website's images to PixelVault, and checking your usage.

## Install

- **Claude (chat, Cowork, Claude Code):** add PixelVault from Claude's directory.
- **Claude Code from this repository:**

  ```
  /plugin marketplace add pixelvault-dev/claude-plugin
  /plugin install pixelvault@pixelvault
  ```

The skills that run the `pixelvault` command-line tool need it installed and signed in: run `/pixelvault-setup` once.

## Data and privacy

The plugin sends data to PixelVault and nowhere else:

- **`mcp.pixelvault.dev`**, the declared connector: the files and requests Claude sends through PixelVault's tools.
- **`api.pixelvault.dev`**, PixelVault's REST API: the skills reach it through the `pixelvault` command-line tool and `curl` to upload files, read usage and manage keys and links. It's the same service as the connector.

No third-party service receives data from the plugin. PixelVault stores the files you upload and the email you sign in with. Files stay until you delete them or an expiry you set passes; uploads made without an account are deleted after 30 days. Details: https://pixelvault.dev/privacy/

## Plans

PixelVault has a free plan with no card: 200 MB of storage, 500 uploads a month and 1 GB of bandwidth. Paid plans start at $5 a month. See https://pixelvault.dev/pricing/.

## Links

- Documentation: https://pixelvault.dev/docs/claude/
- Image hosting API: https://pixelvault.dev/image-hosting-api/
- Privacy: https://pixelvault.dev/privacy/
- Support: hello@pixelvault.dev

## Source

This repository is generated from [pixelvault-dev/skill](https://github.com/pixelvault-dev/skill) by a daily workflow (`.github/workflows/sync.yml`) that copies each release's skills, except two that are meant for other agents. Open issues and pull requests there.

## License

MIT
