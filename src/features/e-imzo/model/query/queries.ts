import { useQuery } from '@tanstack/react-query';

import { eImzoKeys } from './keys';
import { api } from '../../api/api';
import { getCertificateOption } from '../lib/utils/get-certificate-option';

export const useCertificates = () => {
  return useQuery({
    queryKey: eImzoKeys.certificates(),
    queryFn: api.getCertificates,
    select: (response) => response.certificates.map(getCertificateOption),
    staleTime: 0,
    retry: false,
    refetchOnWindowFocus: true,
  });
};
