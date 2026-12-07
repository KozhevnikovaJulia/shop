import React, { useEffect, useRef, useState } from 'react';
import s from './WomenPage.module.css';
import { Header } from '../../components/Header/Header';
import { DataItemType, LooksDataItemType } from '../../../types/types';
import { Carousel } from '../../components/common/Carousel/Carousel';
import { Footer } from '../../components/Footer/Footer';

type PropsType = {
  data: Array<DataItemType>;
  looksData: Array<LooksDataItemType>;
};

export const WomenPage = React.memo(({ data, looksData }: PropsType) => {
  return (
    <div className={s.wrapper}>
      <Header tabsVisible />

      <img className={s.bigImg} src="https://img.ostin.com/upload/content/contentgate/prod/ru_ostin/clp/3840x2160_w_1.webp" alt=""></img>
      <div className={s.sliderWrap}>
        <Carousel data={data} />
      </div>

      <div className={s.bigImgWrap}>
        <img className={s.bigImg} src="https://img.ostin.com/upload/content/contentgate/prod/ru_ostin/clp/desk__w__new__250626.webp" alt=""></img>
        <span className={s.textBtn}>НОВИНКИ</span>
      </div>

      <div className={s.sliderWrap}>
        <Carousel data={looksData} isLooks />
      </div>
      <Footer />
    </div>
  );
});
