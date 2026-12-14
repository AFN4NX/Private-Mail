# PrivateMail

### A Self-Hosted, Multi-Mailbox IMAP Workspace

**PrivateMail** is a self-hosted, receive-only email workspace designed to bring multiple IMAP mailboxes, custom receiving domains, and email aliases into one clean, responsive interface.

It provides centralized inbox management, automated mailbox synchronization, email search, verification-code extraction, alias management, and a Progressive Web App (PWA) experience — all running on your own hosting environment.

\<p align="center">
&#x20; \<a href="[https://github.com/AFN4NX/Private-Mail](https://github.com/AFN4NX/Private-Mail)">
&#x20;   \<img src="[https://img.shields.io/badge/GitHub-AFN4NX%2FPrivate--Mail-181717?style=for-the-badge&logo=github](https://img.shields.io/badge/GitHub-AFN4NX%2FPrivate--Mail-181717?style=for-the-badge\&logo=github)" alt="GitHub Repository">
&#x20; \</a>
&#x20; \<img src="[https://img.shields.io/badge/PHP-8.1%2B-777BB4?style=for-the-badge&logo=php&logoColor=white](https://img.shields.io/badge/PHP-8.1%2B-777BB4?style=for-the-badge\&logo=php\&logoColor=white)" alt="PHP 8.1+">
&#x20; \<img src="[https://img.shields.io/badge/Platform-Self--Hosted-84CC16?style=for-the-badge](https://img.shields.io/badge/Platform-Self--Hosted-84CC16?style=for-the-badge)" alt="Self Hosted">
&#x20; \<img src="[https://img.shields.io/badge/Interface-Responsive-0EA5E9?style=for-the-badge](https://img.shields.io/badge/Interface-Responsive-0EA5E9?style=for-the-badge)" alt="Responsive">
&#x20; \<img src="[https://img.shields.io/badge/PWA-Enabled-5A0FC8?style=for-the-badge&logo=pwa](https://img.shields.io/badge/PWA-Enabled-5A0FC8?style=for-the-badge\&logo=pwa)" alt="PWA">
\</p>

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Requirements](#requirements)
- [Installation](#installation)
- [Initial Configuration](#initial-configuration)
- [IMAP Configuration](#imap-configuration)
- [Receiving Domain Configuration](#receiving-domain-configuration)
- [Mailbox & Alias Management](#mailbox--alias-management)
- [Progressive Web App](#progressive-web-app)
- [Security](#security)
- [Backup & Restore](#backup--restore)
- [Project Structure](#project-structure)
- [Troubleshooting](#troubleshooting)
- [Development](#development)
- [Contributing](#contributing)
- [License](#license)
- [Author](#author)

---

## Overview

PrivateMail is built for users who want complete control over their email-receiving workflow without relying on a third-party webmail interface.

Instead of managing individual inboxes separately, PrivateMail connects to multiple IMAP accounts and presents their messages through a centralized workspace.

The application also supports receiving domains and email aliases, allowing multiple addresses to be managed through connected mailboxes.

### Core Concept

```text
                    Receiving Domains
                           |
                    MX / Catch-all
                           |
                           v
                  Existing Mail Server
                           |
                         IMAP
                           |
                           v
                  +------------------+
                  |    PrivateMail   |
                  +------------------+
                           |
              +------------+------------+
              |            |            |
              v            v            v
          Mailbox 1    Mailbox 2    Mailbox 3
              |            |            |
              +------------+------------+
                           |
                           v
                  Centralized Inbox
                           |
              +------------+------------+
              |            |            |
              v            v            v
           Search       Aliases       PWA
              |
              v
        Email Management
```

PrivateMail does not operate an SMTP server or independently deliver outgoing emails. It connects to existing mail infrastructure through IMAP.

---

## Features

### 1. Unified Inbox

Manage emails from multiple connected IMAP mailboxes in a single interface.

- Centralized inbox view.
- Multi-mailbox synchronization.
- Individual mailbox filtering.
- Email subject and sender previews.
- Unread message indicators.
- Automatic read-status synchronization.
- Configurable automatic refresh.
- Email timestamps displayed in Asia/Dhaka timezone.

### 2. Email Management

A streamlined email-reading experience with useful message actions.

- Full email content rendering.
- HTML and plain-text email support.
- Sender and recipient information.
- Email preview.
- Search through stored messages.
- Copy recipient email addresses.
- Mark messages as read.
- Move messages to the server's Trash folder.

### 3. Verification Code Detection

PrivateMail includes an email classification component that identifies verification codes from supported email content.

- Automatic verification-code extraction.
- Dedicated verification-code display.
- One-click code copying.
- Email categorization.
- Structured message previews.

### 4. Multi-Mailbox Support

Connect and manage multiple IMAP accounts.

- Add multiple mailbox connections.
- Configure individual IMAP credentials.
- Support SSL/TLS and STARTTLS connection options.
- Configure mailbox folders.
- Test connections before saving.
- Manage mailbox configurations through the application.

### 5. Email Alias Management

Create and manage receiving addresses associated with configured domains.

- Random address generation.
- Custom email address creation.
- Multiple receiving domains.
- Individual address management.
- Search and sorting.
- Copy addresses instantly.
- Open an inbox filtered by a specific address.
- Delete existing addresses.

### 6. Domain Management

Connect multiple receiving domains to configured mailboxes.

- Multiple domain support.
- Domain-to-mailbox association.
- Random-domain address generation.
- Custom-domain address generation.
- Receiving-domain configuration.

**Important:** Your domain's MX records and catch-all routing must already deliver incoming messages to a mailbox accessible through IMAP.

### 7. Progressive Web App (PWA)

PrivateMail includes PWA support for an app-like experience.

- Installable on supported devices.
- Standalone application mode.
- Custom application icons.
- Web app manifest.
- Service worker integration.
- Offline fallback page.
- Responsive mobile interface.
- App-style navigation.

### 8. User Interface & Customization

Designed with a modern, responsive interface.

- Dark theme.
- Light theme.
- System theme.
- Customizable appearance.
- Responsive desktop and mobile layouts.
- Animated interface elements.
- Configurable visual effects.
- Adjustable inbox refresh intervals.

### 9. Backup & Restore

PrivateMail provides a backup and restoration workflow to help migrate or recover application data.

- Application backup.
- Backup restoration.
- Migration support.

Always keep an independent copy of your backups in a secure location.

---

## Technology Stack

PrivateMail uses a lightweight PHP-based architecture.

| Technology           | Purpose                         |
| -------------------- | ------------------------------- |
| PHP 8.1+             | Backend application             |
| SQLite               | Persistent application database |
| PDO                  | Database access                 |
| IMAP                 | Mailbox connectivity            |
| HTML5                | Application structure           |
| CSS3                 | Responsive interface            |
| JavaScript           | Client-side interactions        |
| Service Worker       | PWA functionality               |
| Web App Manifest     | Installable application         |
| Apache / `.htaccess` | Web server configuration        |

---

## Architecture

The application follows a modular PHP architecture.

### Backend Components

| Component             | Responsibility                           |
| --------------------- | ---------------------------------------- |
| `bootstrap.php`       | Application initialization               |
| `Auth.php`            | Authentication                           |
| `Security.php`        | Security and CSRF protection             |
| `Database.php`        | Database operations                      |
| `MailService.php`     | IMAP operations                          |
| `MultiMailbox.php`    | Multi-mailbox synchronization            |
| `MailboxRegistry.php` | Mailbox and domain registration          |
| `MailClassifier.php`  | Email classification and code extraction |
| `SettingsService.php` | Application settings                     |
| `BackupService.php`   | Backup operations                        |
| `SetupService.php`    | Initial installation                     |

### API Layer

The application uses PHP API endpoints for inbox operations, mailbox status, aliases, and message actions.

---

## Requirements

Before installing PrivateMail, make sure your hosting environment meets the following requirements.

### Server Requirements

| Requirement        | Minimum                      |
| ------------------ | ---------------------------- |
| PHP                | 8.1 or newer                 |
| Database           | SQLite                       |
| Web server         | Apache recommended           |
| HTTPS              | Required for production      |
| Storage            | Writable application storage |
| Database directory | Writable                     |

### Required PHP Extensions

The following PHP extensions are required:

- `pdo_sqlite`
- `mbstring`
- `imap`
- `openssl`
- `dom`

You can verify installed extensions using:

```bash
php -v
php -m
```

Check that all required extensions are enabled in your PHP configuration.

---

## Installation

### Step 1 — Download the Repository

Clone the repository:

```bash
git clone https://github.com/AFN4NX/Private-Mail.git
```

Navigate into the project:

```bash
cd Private-Mail
```

Alternatively, download the ZIP archive from GitHub and extract it.

### Step 2 — Upload to Your Hosting

Upload the project files to your web hosting document root.

For example:

```text
public_html/
```

Make sure the project entry point is accessible through your domain.

### Step 3 — Verify PHP Requirements

Confirm that the required PHP extensions are installed and enabled.

For cPanel users:

1. Open cPanel.
2. Navigate to Select PHP Version or PHP Extensions.
3. Select PHP 8.1 or newer.
4. Enable the required extensions.
5. Save the configuration.

The exact menu names depend on your hosting provider.

### Step 4 — Configure Directory Permissions

PrivateMail needs writable storage and database directories.

The application automatically attempts to create the required storage directories during setup.

Ensure that the web server user has permission to write to:

```text
storage/
database/
```

Use restrictive permissions wherever possible. Avoid `777` permissions.

### Step 5 — Open the Setup Wizard

Visit:

```text
https://your-domain.com/setup.php
```

The installer checks the server environment and guides you through the initial configuration.

Complete the following steps:

1. Verify server requirements.
2. Claim the installation using the private setup token.
3. Create your application password.
4. Connect your first IMAP mailbox or skip it.
5. Configure a receiving domain or skip it.
6. Choose your preferred appearance and refresh interval.

Once completed, you will be redirected to the PrivateMail workspace.

---

## Initial Configuration

### Application Authentication

During the initial installation, PrivateMail requires a private setup token and an application password.

The setup token is generated within the application's storage directory.

Access the following file through your hosting File Manager:

```text
storage/setup-token.php
```

Copy the token value and use it in the installation wizard.

Keep this token private.

### Application Configuration

The example configuration is located at:

```text
config/app.example.php
```

The application can load a local configuration file from:

```text
config/app.php
```

The default configuration includes:

- Application name.
- Authentication configuration.
- Database location.
- Session settings.
- Mail page size.
- Synchronization interval.

Do not publish credentials, password hashes, or private configuration values.

---

## IMAP Configuration

PrivateMail connects to existing mail servers using IMAP.

During mailbox setup, provide the following information:

| Field        | Description                        |
| ------------ | ---------------------------------- |
| Mailbox Name | A friendly name for the connection |
| IMAP Host    | Your mail server hostname          |
| Port         | IMAP connection port               |
| Encryption   | SSL/TLS or STARTTLS                |
| Username     | IMAP account username              |
| Password     | IMAP account password              |
| Folder       | Mail folder to synchronize         |

### Common IMAP Ports

| Port | Connection Type    |
| ---- | ------------------ |
| 993  | IMAP over SSL/TLS  |
| 143  | IMAP with STARTTLS |

The actual configuration depends on your email hosting provider.

After entering the connection details, use the connection test before saving the mailbox.

---

## Receiving Domain Configuration

To use custom email addresses, your receiving domain must be configured to route incoming mail to a connected mailbox.

### General Workflow

1. Add your domain to PrivateMail.
2. Configure the receiving mailbox.
3. Configure the domain's MX records.
4. Configure catch-all or equivalent routing on your mail server.
5. Verify that incoming messages reach the connected mailbox.
6. Start creating email aliases.

### Example

```text
Domain: example.com

Receiving mailbox:
inbox@example.net

Generated addresses:
user001@example.com
user002@example.com
support@example.com
```

The addresses shown above are illustrative examples.

**Note:** PrivateMail manages aliases inside the application. Actual email delivery depends on the external mail server, DNS configuration, and routing rules.

---

## Mailbox & Alias Management

### Mailboxes

Connected mailboxes provide the underlying IMAP connections used by PrivateMail.

You can configure multiple mailboxes and organize incoming messages through the unified inbox.

### Aliases

Aliases allow you to create receiving addresses under your configured domains.

The application supports random and custom address generation.

You can also search, sort, copy, open, and delete aliases through the address management interface.

---

## Progressive Web App

PrivateMail includes a web app manifest and service worker.

### Installation

Open your PrivateMail domain using a supported browser.

On compatible devices:

- Android: Use the browser's Install App or Add to Home Screen option.
- Desktop: Use the browser's Install option when available.
- iOS: Use Safari's Add to Home Screen option.

### PWA Configuration Files

```text
manifest.json
sw.js
offline.html
assets/pwa.js
```

The PWA provides an installable interface and offline fallback experience.

**Important:** Offline support does not mean that IMAP synchronization or live email retrieval works without an internet connection.

---

## Security

PrivateMail is designed to keep application access and mailbox configuration under your control.

Implemented security-related mechanisms include:

- Application authentication.
- CSRF token verification.
- Secure session configuration.
- HTTP-only session cookies.
- SameSite cookie policy.
- Session strict mode.
- Security-related HTTP response headers.
- Password-protected initial setup.
- Setup wizard access restrictions.
- Isolated email rendering through sandboxed iframes.

### Recommended Deployment Practices

For production deployments:

1. Always use HTTPS.
2. Use a strong, unique application password.
3. Keep IMAP credentials confidential.
4. Restrict access to storage and database files.
5. Never commit private configuration files.
6. Keep PHP and server software updated.
7. Maintain encrypted backups.
8. Avoid exposing setup tokens.
9. Use an appropriately secured hosting environment.

PrivateMail is self-hosted software. The security of the overall deployment also depends on your server, hosting configuration, mail provider, and operational practices.

---

## Backup & Restore

PrivateMail includes a backup interface.

You can access it through:

```text
https://your-domain.com/backup.php
```

Use the available backup and restoration workflow when migrating an installation or recovering application data.

### Backup Recommendations

Keep separate copies of:

- Application database.
- Required application data.
- Local configuration.
- Any additional data required by your deployment.

Never store backups containing mailbox credentials in a publicly accessible directory.

---

## Project Structure

The repository is organized into the following main directories and files:

```text
Private-Mail/
│
├── api/
│   └── API endpoints
│
├── app/
│   └── Application services and modules
│
├── assets/
│   ├── CSS stylesheets
│   ├── JavaScript
│   ├── Icons
│   └── UI assets
│
├── config/
│   └── Application configuration
│
├── database/
│   └── SQLite database storage
│
├── .htaccess
│
├── aliases.php
├── backup.php
├── bootstrap.php
├── index.php
├── login.php
├── logout.php
├── manifest.json
├── offline.html
├── sessions.php
├── settings.php
├── setup.php
└── sw.js
```

The application may create additional runtime files and directories during installation.

---

## Troubleshooting

### Setup Wizard Reports Missing Extensions

Check that all required PHP extensions are enabled:

```bash
php -m
```

Make sure the CLI and web-server PHP configurations use compatible extensions.

### Unable to Connect to IMAP

Verify:

- IMAP hostname.
- Port number.
- Username and password.
- SSL/TLS or STARTTLS configuration.
- Firewall and outbound network restrictions.
- IMAP access permissions on your mail provider.

### Database or Storage Errors

Ensure that the application can write to its required directories.

Check the permissions and ownership of:

```text
storage/
database/
```

### Emails Are Not Appearing

Verify:

1. The IMAP account is accessible.
2. The configured folder exists.
3. Messages are being delivered to the receiving mailbox.
4. The mailbox synchronization process can connect successfully.
5. The receiving domain's MX and catch-all configuration is correct.

### PWA Is Not Installing

Check:

- HTTPS availability.
- `manifest.json`.
- Service worker registration.
- Application icon paths.
- Browser PWA compatibility.

Clear outdated service worker caches if the application has recently been updated.

---

## Development

Contributions, improvements, and bug reports are welcome.

### Clone the Repository

```bash
git clone https://github.com/AFN4NX/Private-Mail.git

cd Private-Mail
```

### Create a Development Branch

```bash
git checkout -b feature/your-feature
```

### Commit Your Changes

```bash
git add -A

git commit -m "Add: your feature description"
```

### Push Your Branch

```bash
git push origin feature/your-feature
```

Then open a Pull Request on GitHub.

---

## Contributing

If you want to contribute to PrivateMail:

1. Fork the repository.
2. Create a dedicated feature branch.
3. Keep changes focused and maintainable.
4. Follow the existing PHP coding conventions.
5. Test your changes before submitting.
6. Provide a clear description of your changes.
7. Submit a Pull Request.

For security-sensitive issues, avoid publishing credentials, private mailbox data, or exploitable details in public reports.

---

## License

No license has currently been specified in this repository.

Unless a license is added, the project should not be assumed to grant permission for redistribution, modification, or commercial use.

---

## Author

**AFN4NX**

Developer and maintainer of PrivateMail.

- GitHub: [@AFN4NX](https://github.com/AFN4NX)
- Repository: [AFN4NX/Private-Mail](https://github.com/AFN4NX/Private-Mail)

---

\<p align="center">   \<strong>PrivateMail\</strong>   \<br>   Your Mail. Your Infrastructure. Your Control.   \<br>\<br>   Built with care by \<a href="[https://github.com/AFN4NX](https://github.com/AFN4NX)">AFN4NX\</a>. \</p>
