import { endpoints } from './endpoints';
import { EImzoCommands, EImzoPlugins } from '../model/constants/e-imzo';
import type { IEImzoCertificatesResponse, IEImzoRequest } from '../model/types/e-imzo';

export const api = {
  getCertificates: () => {
    const request: IEImzoRequest = {
      plugin: EImzoPlugins.PFX,
      name: EImzoCommands.LIST_ALL_CERTIFICATES,
    };

    return new Promise<IEImzoCertificatesResponse>((resolve, reject) => {
      const socket = new WebSocket(endpoints.CERTIFICATES);

      socket.onopen = () => {
        socket.send(JSON.stringify(request));
      };

      socket.onmessage = (event: MessageEvent<string>) => {
        resolve(JSON.parse(event.data) as IEImzoCertificatesResponse);
        socket.close();
      };

      socket.onerror = () => {
        reject(new Error('E-IMZO is not available. Make sure the E-IMZO application is running.'));
      };
    });
  },
};
