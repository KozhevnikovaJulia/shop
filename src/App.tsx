import React, { useEffect } from 'react';
import './App.css';
import { WomenPage } from './ui/pages/WomenPage/WomenPage';
import { KidsPage } from './ui/pages/KidsPage/KidsPage';
import { MenPage } from './ui/pages/MenPage/MenPage';
import { Navigate, Route, Routes } from 'react-router-dom';
import { BasketPage } from './ui/pages/BasketPage/BasketPage';
import { DataItemType, LooksDataItemType } from './types/types';
import { ProductCardPage } from './ui/pages/ProductCardPage/ProductCardPage';
import { CatalogPage } from './ui/pages/CatalogPage/CatalogPage';
import { FavoritesPage } from './ui/pages/FavoritesPage/FavoritePage';
import { buildCategoriesDictionary } from './helpers/helpers';
import { useAppStore } from './store/app.store';

const data = require('./assets/data/data.json');
const looksData = require('./assets/data/looksData.json');

export const App = React.memo(() => {
  const { setDict } = useAppStore();
  const dataMen = Array.isArray(data) ? data.filter((i: DataItemType) => i.tab === 'men').slice(0, 9) : [];
  const dataWomen = Array.isArray(data) ? data.filter((i: DataItemType) => i.tab === 'women').slice(0, 9) : [];
  const dataKids = Array.isArray(data) ? data.filter((i: DataItemType) => i.tab === 'kids').slice(0, 9) : [];

  const looksDataMen = Array.isArray(looksData) ? looksData.filter((i: LooksDataItemType) => i.tab === 'men') : [];
  const looksDataWomen = Array.isArray(looksData) ? looksData.filter((i: LooksDataItemType) => i.tab === 'women') : [];
  const looksDataKids = Array.isArray(looksData) ? looksData.filter((i: LooksDataItemType) => i.tab === 'kids') : [];

  useEffect(() => {
    const dict = buildCategoriesDictionary(data);
    setDict(dict);
  }, []);

  return (
    <div className="App">
      <Routes>
        <Route path="/women" element={<WomenPage data={dataWomen} looksData={looksDataWomen} />} />
        <Route path="/men" element={<MenPage data={dataMen} looksData={looksDataMen} />} />
        <Route path="/kids" element={<KidsPage data={dataKids} looksData={looksDataKids} />} />
        <Route path="/basket" element={<BasketPage />} />
        <Route path="/product" element={<ProductCardPage />} />
        <Route path="/product/:category/:categoryItem" element={<ProductCardPage />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/catalog/:tab/:category/:categoryItem" element={<CatalogPage />} />
        <Route path="/catalog/:tab/:category" element={<CatalogPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />

        <Route path={'*'} element={<Navigate replace to="/women" />} />
      </Routes>
    </div>
  );
});
