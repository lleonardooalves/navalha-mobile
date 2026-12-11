import { useQuery } from '@tanstack/react-query';
import { BARBEARIA_SLUG } from './config';
import { api, ErroApi } from './client';

export function useBarbearia() {
  return useQuery({
    queryKey: ['barbearia', BARBEARIA_SLUG],
    queryFn: async () => {
      const { data, error, response } = await api.GET('/barbearias/{slug}', {
        params: { path: { slug: BARBEARIA_SLUG } },
      });
      if (!data) {
        throw new ErroApi(response.status, error);
      }
      return data;
    },
    staleTime: 10 * 60 * 1000,
  });
}
