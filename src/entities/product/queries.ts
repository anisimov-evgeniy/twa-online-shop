import { useQuery } from '@tanstack/react-query';
import { filterApi, productApi } from '@/shared/api/client';
import { useLog } from '@/entities/debug/context/LogContext.tsx';

export function useProducts(params: {
  page: number;
  size: number;
  sort?: string;
  direction?: 'asc' | 'desc';
  brandName?: string;
  vendorCode?: string;
  supplier?: string;
  category?: string;
  gender?: string;
  age?: string;
}) {
  const { addLog } = useLog();

  return useQuery({
    queryKey: ['products', params],
    queryFn: async () => {
      addLog(`Fetching products with params: ${JSON.stringify(params)}`);
      let productsResponse = await productApi.getProducts(
        params.page,
        params.size,
        params.sort,
        params.direction,
        params.brandName,
        params.vendorCode,
        params.supplier,
        params.category,
        params.gender,
        params.age,
      );
      return {
        body: productsResponse.data,
        total: Number(
          productsResponse.headers['x-total-count'] ?? productsResponse.data.totalElements ?? 0,
        ),
        pages: Number(
          productsResponse.headers['x-total-pages'] ?? productsResponse.data.totalPages ?? 0,
        ),
      };
    },
    refetchOnWindowFocus: false,
  });
}

export const useBrands = () => {
  const { addLog } = useLog();
  return useQuery({
    queryKey: ['brands'],
    queryFn: async () => {
      addLog(`Fetching brands`);
      return (await filterApi.getBrands()).data;
    },
    refetchOnWindowFocus: false,
  });
};
export const useSuppliers = () => {
  const { addLog } = useLog();
  return useQuery({
    queryKey: ['suppliers'],
    queryFn: async () => {
      addLog(`Fetching suppliers`);
      return (await filterApi.getSuppliers()).data;
    },
    refetchOnWindowFocus: false,
  });
};
export const useCategories = () => {
  const { addLog } = useLog();
  return useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      addLog(`Fetching categories`);
      return (await filterApi.getCategories()).data;
    },
    refetchOnWindowFocus: false,
  });
};
export const useGenders = () => {
  const { addLog } = useLog();
  return useQuery({
    queryKey: ['genders'],
    queryFn: async () => {
      addLog(`Fetching genders`);
      return (await filterApi.getGenders()).data;
    },
    refetchOnWindowFocus: false,
  });
};

export const useAges = () => {
  const { addLog } = useLog();
  return useQuery({
    queryKey: ['ages'],
    queryFn: async () => {
      addLog(`Fetching ages`);
      return (await filterApi.getAges()).data;
    },
    refetchOnWindowFocus: false,
  });
};
