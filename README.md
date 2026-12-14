<div align="center">

# PrivateMail

**Your inbox. Your infrastructure. Your rules.**

A lightweight, self-hosted email workspace for managing multiple IMAP inboxes,<br>
custom domains and email aliases from a single, beautifully simple interface.

[![PHP](https://img.shields.io/badge/PHP-8.1%2B-777BB4?style=for-the-badge&logo=php&logoColor=white)](https://www.php.net/)
[![SQLite](https://img.shields.io/badge/SQLite-Database-003B57?style=for-the-badge&logo=sqlite&logoColor=white)](https://www.sqlite.org/)
[![Self Hosted](https://img.shields.io/badge/Self--Hosted-18181B?style=for-the-badge&logo=serverfault&logoColor=A3E635)](#getting-started)
[![PWA](https://img.shields.io/badge/PWA-Ready-A3E635?style=for-the-badge&logo=pwa&logoColor=18181B)](#install-as-an-app)

[![Stars](https://img.shields.io/github/stars/AFN4NX/Private-Mail?style=flat-square&color=84CC16)](https://github.com/AFN4NX/Private-Mail/stargazers)
[![Issues](https://img.shields.io/github/issues/AFN4NX/Private-Mail?style=flat-square&color=84CC16)](https://github.com/AFN4NX/Private-Mail/issues)
[![Last commit](https://img.shields.io/github/last-commit/AFN4NX/Private-Mail?style=flat-square&color=84CC16)](https://github.com/AFN4NX/Private-Mail/commits/main/)

[Features](#features) · [Installation](#getting-started) · [Configuration](#configuration) · [Security](#security) · [Contributing](#contributing)

</div>

---

## Why PrivateMail?

Managing separate webmail interfaces should not be part of your daily routine. PrivateMail brings your existing receiving mailboxes together in a dedicated workspace that you deploy and manage yourself.

Built around a minimal PHP and SQLite architecture, it combines a responsive interface with practical tools for organizing incoming messages and addresses. It is particularly useful for personal domains, catch-all inboxes and multi-mailbox workflows.

> [!IMPORTANT]
> PrivateMail is a **receive-only IMAP client**, not an email hosting service or SMTP server. You need an existing mail provider or mail server to receive messages. Sending and replying to emails are outside the scope of the application.

## Features

| Module | Capabilities |
| :--- | :--- |
| 📥 **Unified inbox** | Multiple IMAP connections, mailbox filters, message previews, search and read status |
| ✉️ **Message viewer** | HTML and plain-text messages, recipient details and trash actions |
| 🔑 **Verification codes** | Code detection and convenient copy controls |
| 🌐 **Custom domains** | Associate receiving domains with connected mailboxes |
| 🪄 **Address manager** | Random and custom aliases, address search, copying and filtered inboxes |
| 🎨 **Adaptive interface** | Light, dark and system themes with a responsive mobile and desktop layout |
| 🔄 **Synchronization** | Adjustable automatic refresh and mailbox synchronization |
| 📱 **Progressive Web App** | Home-screen installation, standalone display and an offline fallback |
| 🛡️ **Account controls** | Password authentication and session management |
| 📦 **Portability** | Guided initial setup, backup and restoration |

## How it works

```mermaid
flowchart TD
    A[Incoming email] --> B[Domain MX and mail routing]
    B --> C[Existing mail server]
    C --> D[IMAP mailboxes]
    D --> E[PrivateMail]
    E --> F[Unified inbox]
    E --> G[Address manager]
    E --> H[Desktop and mobile PWA]
    style E fill:#A3E635,stroke:#84CC16,color:#18181B
```

PrivateMail reads messages from your mail infrastructure through IMAP. Aliases organize the addresses you use; the actual delivery of those messages remains the responsibility of your mail server.

## Getting started

### Requirements

| Component | Requirement |
| :--- | :--- |
| PHP | 8.1 or later with compatible extensions |
| Database | SQLite via PDO |
| Web server | Apache recommended |
| PHP extensions | `pdo_sqlite`, `mbstring`, `imap`, `openssl`, `dom` |
| Network | Access to your provider's IMAP endpoint |
| Transport | HTTPS for production |
| Permissions | Application runtime directories writable by the web server |

Check your PHP environment:

```bash
php -v
php -m
```

For PHP 8.4 and later, IMAP may need to be installed separately through PECL or your hosting provider's extension packages. Use a currently supported PHP version where possible.

### 1. Download PrivateMail

```bash
git clone https://github.com/AFN4NX/Private-Mail.git
cd Private-Mail
```

Alternatively, [download the ZIP archive](https://github.com/AFN4NX/Private-Mail/archive/refs/heads/main.zip) and extract it.

### 2. Deploy to your web server

Place the application files in your selected site's document root, such as `public_html/` on cPanel. Enable the required PHP extensions and make sure the web server can write to `database/` and the runtime `storage/` directory. Allow the installer to create runtime directories as needed.

Apache deployments should honor the repository's `.htaccess` rules. If using another web server, configure equivalent access restrictions before making the application public. Never use world-writable permissions as a shortcut.

### 3. Run the setup wizard

Open `https://mail.example.com/setup.php` in your browser, replacing the example hostname with your own.

1. Check the environment requirements.
2. Obtain the private setup token from `storage/setup-token.php` using your server's file manager or SSH.
3. Set an application password and complete the installation.
4. Add your first IMAP connection and receiving domain when ready.
5. Choose your appearance and refresh preferences.

Keep the setup token private. After setup, sign in to your new workspace.

## Configuration

### IMAP connections

Open the mailbox configuration interface and enter the settings supplied by your email provider.

| Setting | Example |
| :--- | :--- |
| Mailbox name | Personal Inbox |
| Host | `imap.example.com` |
| Port | `993` |
| Encryption | SSL/TLS |
| Username | `inbox@example.com` |
| Password | Your mailbox password or provider-issued app password, if supported |
| Folder | `INBOX` |

Use the connection test before saving. Port `143` with STARTTLS may also be used when supported by your provider. Do not disable certificate validation to work around TLS errors.

### Domains and aliases

To use addresses such as `hello@example.com`:

- Configure the domain's MX records and receiving rules with your mail provider.
- Route the intended addresses to a mailbox connected to PrivateMail, using catch-all or equivalent routing if desired.
- Associate the domain with that mailbox in PrivateMail.
- Create a custom or randomly generated address and verify delivery with a test message.

Registering or deleting an alias inside PrivateMail does not itself create or remove mail-server routing rules.

### Application configuration

The repository provides `config/app.example.php` as a reference. A local `config/app.php` can be used for deployment-specific settings. Keep local configuration and any secrets out of version control.

## Install as an app

Visit your deployed PrivateMail instance over HTTPS in a compatible browser.

| Platform | Installation |
| :--- | :--- |
| Android | Browser menu → Install app / Add to Home screen |
| iOS | Safari → Share → Add to Home Screen |
| Desktop | Browser install icon or application menu, when available |

The offline fallback provides an appropriate experience when the network is unavailable. Fetching new email still requires a working connection to your server and mail provider.

## Security

The application includes authentication, CSRF checks, session cookie protections and isolated rendering of HTML messages. Self-hosting gives you control of the deployment, but does not guarantee its security.

Before exposing an installation publicly:

- Enable HTTPS and use a strong, unique password.
- Ensure `config/`, `database/` and `storage/` cannot be downloaded through the web server.
- Keep PHP, web-server packages and the application updated.
- Protect IMAP credentials and backup files; do not commit them to Git.
- Review active sessions and investigate unfamiliar access.

These are deployment recommendations, not a claim of an independent security audit.

## Backup and migration

Use the application's backup interface (`backup.php`) to export or restore application data. Before moving to another host, keep a separate protected copy of relevant configuration, database and runtime files. Test restoration on the destination before decommissioning the original instance.

## Project structure

```text
Private-Mail/
├── api/                 # Application endpoints
├── app/                 # Backend services
├── assets/              # Styles, scripts, icons and UI resources
├── config/              # Configuration templates and settings
├── database/            # Database-related files
├── .htaccess            # Apache configuration
├── index.php            # Inbox workspace
├── aliases.php          # Address management
├── settings.php         # Application preferences
├── sessions.php         # Session management
├── backup.php           # Backup and restore
├── setup.php            # Installation wizard
├── bootstrap.php        # Application initialization
├── login.php            # Authentication entry point
├── logout.php           # Sign out
├── manifest.json        # PWA metadata
├── offline.html         # Offline fallback
└── sw.js                # Service worker
```

Runtime files may be created during installation.

## Troubleshooting

<details>
<summary><b>Setup reports a missing PHP extension</b></summary>

Check your hosting PHP extension settings and confirm that the web server uses the expected PHP version. The CLI PHP configuration may differ from the web configuration.

</details>

<details>
<summary><b>IMAP connection fails or messages are missing</b></summary>

Check the provider's hostname, authentication requirements, port, encryption mode, mailbox folder and outbound firewall rules. For custom domains, confirm that messages actually reach the connected mailbox before troubleshooting PrivateMail.

</details>

<details>
<summary><b>Database or storage errors</b></summary>

Verify directory ownership, write access for the web server and available disk space. Keep sensitive directories inaccessible over HTTP.

</details>

<details>
<summary><b>The app installation option is unavailable</b></summary>

Confirm HTTPS, browser compatibility, manifest availability, service worker registration and valid icon resources.

</details>

## Contributing

Feedback, bug reports and improvements are welcome. For proposed changes, open an issue or submit a focused pull request with a clear description and testing notes.

- [Report an issue](https://github.com/AFN4NX/Private-Mail/issues/new)
- [Browse pull requests](https://github.com/AFN4NX/Private-Mail/pulls)

Do not include private mailbox data, passwords, setup tokens or other secrets in public reports. Report sensitive security findings privately to the maintainer.

## License

No explicit license is currently included in the repository. Public access to the source code does not by itself grant permission to redistribute or modify it. Refer to any license subsequently published by the maintainer.

---

<div align="center">

**PrivateMail**<br>
A simpler way to manage the mail you receive.

Developed by [**AFN4NX**](https://github.com/AFN4NX)

If you find this project useful, consider giving it a ⭐.

[Back to top](#privatemail)

</div>
