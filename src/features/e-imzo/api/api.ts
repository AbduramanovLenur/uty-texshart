import { endpoints } from './endpoints';
import { EImzoCommands, EImzoErrors, EImzoPlugins, PKCS7_DETACHED } from '../model/constants/e-imzo';
import type {
  IEImzoCertificate,
  IEImzoCertificatesResponse,
  IEImzoLoadKeyResponse,
  IEImzoPkcs7Response,
  IEImzoRequest,
  IEImzoVerifyPasswordResponse,
} from '../model/types/e-imzo';

export const api = {
  getCertificates: () => {
    const request: IEImzoRequest = {
      plugin: EImzoPlugins.PFX,
      name: EImzoCommands.LIST_ALL_CERTIFICATES,
    };

    return new Promise<IEImzoCertificatesResponse>((resolve, reject) => {
      const socket = new WebSocket(endpoints.CRYPT_API);

      socket.onopen = () => {
        socket.send(JSON.stringify(request));
      };

      socket.onmessage = (event: MessageEvent<string>) => {
        resolve(JSON.parse(event.data) as IEImzoCertificatesResponse);
        socket.close();
      };

      socket.onerror = () => {
        reject(new Error(EImzoErrors.NOT_RUNNING));
      };
    });
  },
  loadKey: (certificate: IEImzoCertificate) => {
    const request: IEImzoRequest = {
      plugin: EImzoPlugins.PFX,
      name: EImzoCommands.LOAD_KEY,
      arguments: [certificate.disk, certificate.path, certificate.name, certificate.alias],
    };

    return new Promise<IEImzoLoadKeyResponse>((resolve, reject) => {
      const socket = new WebSocket(endpoints.CRYPT_API);

      socket.onopen = () => {
        socket.send(JSON.stringify(request));
      };

      socket.onmessage = (event: MessageEvent<string>) => {
        const response = JSON.parse(event.data) as IEImzoLoadKeyResponse;

        socket.close();

        if (!response.success) {
          reject(new Error(EImzoErrors.LOAD_KEY_FAILED));
          return;
        }

        resolve(response);
      };

      socket.onerror = () => {
        reject(new Error(EImzoErrors.NOT_RUNNING));
      };
    });
  },
  verifyPassword: (keyId: string) => {
    const request: IEImzoRequest = {
      plugin: EImzoPlugins.PFX,
      name: EImzoCommands.VERIFY_PASSWORD,
      arguments: [keyId],
    };

    return new Promise<IEImzoVerifyPasswordResponse>((resolve, reject) => {
      const socket = new WebSocket(endpoints.CRYPT_API);

      socket.onopen = () => {
        socket.send(JSON.stringify(request));
      };

      socket.onmessage = (event: MessageEvent<string>) => {
        resolve(JSON.parse(event.data) as IEImzoVerifyPasswordResponse);
        socket.close();
      };

      socket.onerror = () => {
        reject(new Error(EImzoErrors.NOT_RUNNING));
      };
    });
  },
  createPkcs7: (dataBase64: string, keyId: string) => {
    const request: IEImzoRequest = {
      plugin: EImzoPlugins.PKCS7,
      name: EImzoCommands.CREATE_PKCS7,
      arguments: [dataBase64, keyId, PKCS7_DETACHED],
    };

    return new Promise<IEImzoPkcs7Response>((resolve, reject) => {
      const socket = new WebSocket(endpoints.CRYPT_API);

      socket.onopen = () => {
        socket.send(JSON.stringify(request));
      };

      socket.onmessage = (event: MessageEvent<string>) => {
        const response = JSON.parse(event.data) as IEImzoPkcs7Response;

        socket.close();

        if (!response.success) {
          reject(new Error(EImzoErrors.SIGN_FAILED));
          return;
        }

        resolve(response);
      };

      socket.onerror = () => {
        reject(new Error(EImzoErrors.NOT_RUNNING));
      };
    });
  },
};
