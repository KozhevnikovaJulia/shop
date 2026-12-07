import React from 'react';
import s from './ProductCard.module.css';
import { BasketType, DataItemType } from '../../../../types/types';
import { PiHandbag } from 'react-icons/pi';
import { ImgButton } from '../../common/ImgButton/ImgButton';
import { useAppStore } from '../../../../store/app.store';

type PropsType = {
  productObj: DataItemType;
};

export const ProductCard = React.memo(({ productObj }: PropsType) => {
  const { basketData, setBasketData } = useAppStore();

  const onClickAddBasket = () => {};
  return (
    <div className={s.wrapper}>
      <div className={s.photos}>
        <div className={s.mainPhoto}>
          <img className={s.productImg} src={productObj.src} alt={productObj.name}></img>
        </div>
        <div className={s.otherPhotos}></div>
      </div>

      <div className={s.info}>
        <div>{productObj.name}</div>
        <div> {productObj.price}</div>
        <div>{productObj.color}</div>

        <div>
          {productObj.sizeArr.map(i => {
            return <div>{i}</div>;
          })}
        </div>

        <ImgButton isDisabled={false} onClick={onClickAddBasket}>
          <div className={s.btnContent}>
            <PiHandbag size={30} className={s.faIcon} />
            <span className={s.faIcon}>ДОБАВИТЬ В КОРЗИНУ</span>
          </div>
        </ImgButton>

        <div>
          <span>ХАРАКТЕРИСТИКИ</span>
        </div>

        <div>
          <span>УХОД ЗА ИЗДЕЛИЕМ</span>
        </div>
      </div>
    </div>
  );
});
