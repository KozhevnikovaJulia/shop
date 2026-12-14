import React, { useState } from 'react';
import s from './CarouselProductCard.module.css';
import { PiHeart, PiHeartFill } from 'react-icons/pi';
import { DataItemType, FavoritesType } from '../../../../types/types';
import { useAppStore } from '../../../../store/app.store';
import { useNavigate } from 'react-router-dom';
import { byText } from '../../../../helpers/helpers';

type PropsType = {
  productObj: DataItemType;
  widthImg?: string;
  heightImg?: string;
  widthCard?: string;
  heightCard?: string;
};

export const CarouselProductCard = React.memo(({ productObj, widthImg, heightImg, widthCard, heightCard }: PropsType) => {
  const { setProduct, setCategory, setCategoryItem, setCatalogTab, favoritesData, setFavoritesData, dict } = useAppStore();
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();

  const isLike = favoritesData.find(i => i.sku === productObj.sku);

  const onClickProduct = () => {
    const categorySlug = byText(dict, productObj.category);
    const categoryItemSlug = byText(dict, productObj.categoryItem);

    setProduct(productObj);
    navigate(`/product/${categorySlug}/${categoryItemSlug}`);

    setCategory(productObj.category);
    setCategoryItem(productObj.categoryItem);
    setCatalogTab(`/${productObj.tab}`);
  };

  const onClickAddFavorites = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!productObj) return;

    const newItem: FavoritesType = {
      src: productObj.src,
      price: productObj.price,
      color: productObj.color,
      sizeArr: productObj.sizeArr,
      currentSize: productObj.currentSize,
      sku: productObj.sku,
      name: productObj.name,
      kind: productObj.kind,

      src2: productObj.src2,
      tab: productObj.tab,
      specifications: productObj.specifications,
      care: productObj.care,
      otherPhotos: productObj.otherPhotos,
      category: productObj.category,
      categoryItem: productObj.categoryItem,
    };
    const favoritesDataCopy: Array<FavoritesType> = JSON.parse(JSON.stringify(favoritesData));
    favoritesDataCopy.push(newItem);
    setFavoritesData(favoritesDataCopy);
  };
  const onClickDelFromFavorites = (e: React.MouseEvent) => {
    e.stopPropagation();
    const favoritesDataCopy = favoritesData.filter(i => i.sku !== productObj.sku);
    setFavoritesData(favoritesDataCopy);
  };
  return (
    <div className={s.card} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)} onClick={onClickProduct} style={{ width: widthCard, height: heightCard }}>
      <div style={{ position: 'relative' }}>
        <img className={s.productImg} src={isHovered ? productObj.src2 : productObj.src} alt={productObj.name} style={{ width: widthImg, height: heightImg }}></img>
        {isLike ? <PiHeartFill size={30} className={s.faIcon} onClick={onClickDelFromFavorites} /> : <PiHeart size={30} className={s.faIcon} onClick={onClickAddFavorites} />}
      </div>

      <div className={s.productInfo}>{productObj.name.toUpperCase()}</div>
      <div className={s.productInfo}>{productObj.price.toLocaleString('ru-RU') + ' P.'}</div>
      <div className={s.productInfo}>{productObj.kind.toUpperCase()}</div>
    </div>
  );
});
