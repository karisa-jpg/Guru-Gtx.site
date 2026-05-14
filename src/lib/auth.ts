
import { derivApi } from './deriv-api';

export const authorize = (token: string): Promise<any> => {
  return new Promise((resolve, reject) => {
    derivApi.onMessage('authorize', (data) => {
      if (data.error) {
        reject(data.error);
      } else {
        resolve(data.authorize);
      }
    });

    derivApi.send({ authorize: token });
  });
};

export const logout = (): void => {
  derivApi.send({ logout: 1 });
};
