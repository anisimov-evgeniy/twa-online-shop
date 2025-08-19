import { useQuery } from '@tanstack/react-query';
import { productApi, filterApi } from '@/shared/api/client';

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
  return useQuery({
    queryKey: ['products', params],
    queryFn: () =>
      productApi
        .getProducts(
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
        )
        .then((r) => ({
          body: r.data,
          total: Number(r.headers['x-total-count'] ?? r.data.totalElements ?? 0),
          pages: Number(r.headers['x-total-pages'] ?? r.data.totalPages ?? 0),
        })),
    refetchOnWindowFocus: false,
  });
}

export const useBrands = () =>
  useQuery({
    queryKey: ['brands'],
    queryFn: () => filterApi.getBrands().then((r) => r.data),
    refetchOnWindowFocus: false,
  });
export const useSuppliers = () =>
  useQuery({
    queryKey: ['suppliers'],
    queryFn: () => filterApi.getSuppliers().then((r) => r.data),
    refetchOnWindowFocus: false,
  });
export const useCategories = () =>
  useQuery({
    queryKey: ['categories'],
    queryFn: () => filterApi.getCategories().then((r) => r.data),
    refetchOnWindowFocus: false,
  });
export const useGenders = () =>
  useQuery({
    queryKey: ['genders'],
    queryFn: () => filterApi.getGenders().then((r) => r.data),
    refetchOnWindowFocus: false,
    staleTime: 1000 * 60 * 60,
  });
export const useAges = () =>
  useQuery({
    queryKey: ['ages'],
    queryFn: () => filterApi.getAges().then((r) => r.data),
    refetchOnWindowFocus: false,
  });
