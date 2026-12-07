import React from 'react';
import s from './CarouselLookCard.module.css';
import { DataItemType } from '../../../../types/types';

type PropsType = {
  productObj: DataItemType;
};

export const CarouselLookCard = React.memo(({ productObj }: PropsType) => {
  return (
    <div className={s.card}>
      <img className={s.productImg} src={productObj.src} alt={productObj.name}></img>
    </div>
  );
});
