import React, { useEffect, useRef, useState } from 'react';
import s from './BasketPage.module.css';
import { Header } from '../../components/Header/Header';
import { Footer } from '../../components/Footer/Footer';

export const BasketPage = React.memo(() => {
  return (
    <div className={s.homeWrapper}>
      <Header />
      <div>Корзина</div>
      <Footer />
    </div>
  );
});
