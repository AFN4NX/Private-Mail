<?php
declare(strict_types=1);
return [
    'mailbox' => getenv('PRIVATEMAIL_IMAP_MAILBOX') ?: '{mail.example.com:993/imap/ssl}INBOX',
    'username' => getenv('PRIVATEMAIL_IMAP_USERNAME') ?: '',
    'password' => getenv('PRIVATEMAIL_IMAP_PASSWORD') ?: '',
    // Optional: set an existing server Trash folder, e.g. 'INBOX.Trash'.
    // 'trash_mailbox' => 'Trash',
    'options' => ['DISABLE_AUTHENTICATOR' => 'GSSAPI'],
];
