export const MAX_PASSWORD_ATTEMPTS = 3;

export const WRONG_PASSWORD_STATUS = -9999;

export const EImzoErrors = {
  NOT_RUNNING: 'authentication.eImzo.notRunning',
  LOAD_KEY_FAILED: 'authentication.eImzo.loadKeyFailed',
  SIGN_FAILED: 'authentication.eImzo.signFailed',
  ATTEMPTS_EXCEEDED: 'authentication.eImzo.attemptsExceeded',
} as const;

export const EImzoPlugins = {
  PFX: 'pfx',
  PKCS7: 'pkcs7',
} as const;

export const EImzoCommands = {
  LIST_ALL_CERTIFICATES: 'list_all_certificates',
  LOAD_KEY: 'load_key',
  VERIFY_PASSWORD: 'verify_password',
  CREATE_PKCS7: 'create_pkcs7',
} as const;

export const PKCS7_DETACHED = 'no';

export const EImzoAliasKeys = {
  CN: 'cn',
  ORGANIZATION: 'o',
  PINFL: '1.2.860.3.16.1.2',
  TIN: '1.2.860.3.16.1.1',
  SERIAL_NUMBER: 'serialnumber',
  VALID_TO: 'validto',
} as const;
