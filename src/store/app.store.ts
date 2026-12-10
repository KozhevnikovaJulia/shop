import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { BasketType, DataItemType, DictItemType, FavoritesType, FiltersDataType } from '../types/types';

type AppStateType = {
  status: string;
  error: string | null;
  currentPathname: string;
  product: DataItemType | null;
  category: string;
  categoryItem: string;
  catalogTab: string;
  basketData: Array<BasketType>;
  favoritesData: Array<FavoritesType>;
  dict: Array<DictItemType>;
  filtersData: FiltersDataType;

  setStatus: (value: string) => void;
  setError: (value: string | null) => void;
  setCurrentPathname: (value: string) => void;
  setProduct: (value: DataItemType) => void;
  setCategory: (value: string) => void;
  setCategoryItem: (value: string) => void;
  setCatalogTab: (value: string) => void;
  setBasketData: (value: Array<BasketType>) => void;
  setFavoritesData: (value: Array<FavoritesType>) => void;
  setDict: (value: Array<DictItemType>) => void;
  setFiltersData: (value: FiltersDataType) => void;
};

export const useAppStore = create<AppStateType>()(
  persist(
    set => ({
      status: 'success',
      error: null,
      currentPathname: '/',
      product: null,
      category: '',
      categoryItem: '',
      catalogTab: '/women',
      basketData: [],
      favoritesData: [],
      dict: [],
      filtersData: {
        sort: 'По популярности',
        category: [],
        size: [],
        color: [],
        price: null,
      },

      setStatus(value: string) {
        set({ status: value });
      },
      setError(value: string | null) {
        set({ error: value });
      },
      setCurrentPathname(value: string) {
        set({ currentPathname: value });
      },
      setProduct(value: DataItemType) {
        set({ product: value });
      },
      setCategory(value: string) {
        set({ category: value });
      },
      setCategoryItem(value: string) {
        set({ categoryItem: value });
      },
      setCatalogTab(value: string) {
        set({ catalogTab: value });
      },
      setBasketData(value: Array<BasketType>) {
        set({ basketData: value });
      },
      setFavoritesData(value: Array<FavoritesType>) {
        set({ favoritesData: value });
      },
      setDict(value: Array<DictItemType>) {
        set({ dict: value });
      },
      setFiltersData(value: FiltersDataType) {
        set({ filtersData: value });
      },
    }),

    {
      name: 'app',
      storage: createJSONStorage(() => sessionStorage),
      partialize: state => ({
        status: state.status,
        error: state.error,
        currentPathname: state.currentPathname,
        product: state.product,
        category: state.category,
        categoryItem: state.categoryItem,
        catalogTab: state.catalogTab,
        basketData: state.basketData,
        favoritesData: state.favoritesData,
        dict: state.dict,
        filtersData: state.filtersData,
      }),
    },
  ),
);
