import React, { useState } from 'react';
import s from './CarouselProductCard.module.css';
import { PiHeart, PiHeartFill } from 'react-icons/pi';
import { DataItemType } from '../../../../types/types';
import { useAppStore } from '../../../../store/app.store';
import { useNavigate } from 'react-router-dom';
import { transliterate } from '../../../../helpers/helpers';

type PropsType = {
  productObj: DataItemType;
};

export const CarouselProductCard = React.memo(({ productObj }: PropsType) => {
  const { setProduct, setCategory, setCategoryItem, setCatalogTab } = useAppStore();
  const [isHovered, setIsHovered] = useState(false);
  const [isLike, setIsLike] = useState(false);
  const navigate = useNavigate();

  const onClickProduct = () => {
    const categorySlug = transliterate(productObj.category);
    const categoryItemSlug = transliterate(productObj.categoryItem);

    setProduct(productObj);
    navigate(`/product/${categorySlug}/${categoryItemSlug}`);

    setCategory(productObj.category);
    setCategoryItem(productObj.categoryItem);
    setCatalogTab(`/${productObj.tab}`);
  };
  return (
    <div className={s.card} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)} onClick={onClickProduct}>
      <div style={{ position: 'relative' }}>
        <img className={s.productImg} src={isHovered ? productObj.src2 : productObj.src} alt={productObj.name}></img>
        {isLike ? (
          <PiHeartFill
            size={30}
            className={s.faIcon}
            onClick={() => {
              setIsLike(!isLike);
            }}
          />
        ) : (
          <PiHeart
            size={30}
            className={s.faIcon}
            onClick={() => {
              setIsLike(!isLike);
            }}
          />
        )}
      </div>

      <div className={s.productInfo}>{productObj.name.toUpperCase()}</div>
      <div className={s.productInfo}>{productObj.price.toLocaleString('ru-RU') + ' P.'}</div>
      <div className={s.productInfo}>{productObj.kind.toUpperCase()}</div>
    </div>
  );
});
