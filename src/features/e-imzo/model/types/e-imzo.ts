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

export type TEImzoAlias = Record<string, string>;
