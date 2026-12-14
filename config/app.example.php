<?php
declare(strict_types=1);
const APP_NAME = 'PrivateMail';
define('APP_ACCESS_PASSWORD', getenv('PRIVATEMAIL_ACCESS_PASSWORD') ?: '');
define('APP_PASSWORD_HASH', getenv('PRIVATEMAIL_PASSWORD_HASH') ?: '');
const SYNC_INTERVAL_SECONDS = 30;
const DB_PATH = __DIR__ . '/../database/privatemail.sqlite';
const SESSION_IDLE_SECONDS = 2592000;
const MAIL_PAGE_SIZE = 50;
