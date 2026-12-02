import type { EImzoCommands, EImzoPlugins } from '../constants/e-imzo';

export type TEImzoPlugin = (typeof EImzoPlugins)[keyof typeof EImzoPlugins];

export type TEImzoCommand = (typeof EImzoCommands)[keyof typeof EImzoCommands];

export interface IEImzoRequest {
  plugin: TEImzoPlugin;
  name: TEImzoCommand;
  arguments?: string[];
}

export interface IEImzoCertificate {
  disk: string;
  path: string;
  name: string;
  alias: string;
}

export interface IEImzoCertificatesResponse {
  certificates: IEImzoCertificate[];
  success: boolean;
  reason?: string;
}

export interface IEImzoLoadKeyResponse {
  keyId: string;
  type: string;
  success: boolean;
  reason?: string;
}

export interface IEImzoVerifyPasswordResponse {
  success: boolean;
  status?: number;
  reason?: string;
}

export interface IEImzoKey extends IEImzoVerifyPasswordResponse {
  keyId: string;
}

export interface IEImzoPkcs7Response {
  pkcs7_64: string;
  signer_serial_number: string;
  signature_hex: string;
  success: boolean;
  status?: number;
  reason?: string;
}

export type TEImzoAlias = Record<string, string>;

export interface ISignData {
  tin?: string;
  pinfl?: string;
}
