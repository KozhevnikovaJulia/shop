import React, { useEffect, useRef, useState } from 'react';
import s from './FavoritesPage.module.css';
import { Header } from '../../components/Header/Header';
import { Footer } from '../../components/Footer/Footer';
import { useNavigate } from 'react-router-dom';
import { ImgButton } from '../../components/common/ImgButton/ImgButton';
import { HiOutlineArrowLeft } from 'react-icons/hi';
import { TbCircleCheck } from 'react-icons/tb';
import { PiHeartFill, PiHeart, PiHandbag } from 'react-icons/pi';
import { useAppStore } from '../../../store/app.store';
import { BasketType, FavoritesType } from '../../../types/types';
import { Select } from '../../components/common/Select/Select';
import { byText } from '../../../helpers/helpers';

export const FavoritesPage = React.memo(() => {
  const navigate = useNavigate();
  const { favoritesData, setFavoritesData, basketData, setBasketData, setProduct, setCategory, setCategoryItem, setCatalogTab, dict } = useAppStore();
  const [errorSku, setErrorSku] = useState<string | null>(null);

  const onClickBackShop = () => {
    navigate(-1);
  };
  const onClickDelFromFavorites = (e: React.MouseEvent, itemFavorites: FavoritesType) => {
    e.stopPropagation();
    const favoritesDataCopy = favoritesData.filter(i => i.sku !== itemFavorites.sku);
    setFavoritesData(favoritesDataCopy);
  };
  const onClickGoToBasket = () => {
    navigate('/basket');
  };

  const onClickAddBasket = (itemFavorites: FavoritesType) => {
    if (itemFavorites.currentSize === '') {
      setErrorSku(itemFavorites.sku);
    } else {
      const newItem: BasketType = {
        src: itemFavorites.src,
        price: itemFavorites.price,
        color: itemFavorites.color,
        currentSize: itemFavorites.currentSize,
        sku: itemFavorites.sku,
        name: itemFavorites.name,
        kind: itemFavorites.kind,
        sizeArr: itemFavorites.sizeArr,

        src2: itemFavorites.src2,
        tab: itemFavorites.tab,
        specifications: itemFavorites.specifications,
        care: itemFavorites.care,
        otherPhotos: itemFavorites.otherPhotos,
        category: itemFavorites.category,
        categoryItem: itemFavorites.categoryItem,

        count: 1,
        isSelect: true,
      };

      const basketDataCopy: BasketType[] = JSON.parse(JSON.stringify(basketData));
      basketDataCopy.push(newItem);
      setBasketData(basketDataCopy);
    }
  };
  const onClickProduct = (productObj: FavoritesType) => {
    const categorySlug = byText(dict, productObj.category);
    const categoryItemSlug = byText(dict, productObj.categoryItem);

    setProduct(productObj);
    navigate(`/product/${categorySlug}/${categoryItemSlug}`);

    setCategory(productObj.category);
    setCategoryItem(productObj.categoryItem);
    setCatalogTab(`/${productObj.tab}`);
  };
  useEffect(() => {
    if (!errorSku) return;

    const timer = setTimeout(() => {
      setErrorSku(null);
    }, 3000);

    return () => clearTimeout(timer);
  }, [errorSku]);
  return (
    <div className={s.wrapper}>
      <Header />
      {favoritesData.length > 0 ? (
        <div className={s.content}>
          <div className={s.titileBlock}>
            <div className={s.title}>Избранное</div>

            <ImgButton isDisabled={false} onClick={onClickBackShop}>
              <div className={s.btnContent}>
                <HiOutlineArrowLeft size={30} className={`${s.faIcon} `} />
                <div>
                  Вернуться
                  <br /> в магазин
                </div>
              </div>
            </ImgButton>
          </div>

          <div className={s.favorites}>
            {favoritesData.map(i => {
              const isInBasket = basketData.find(item => item.sku === i.sku && item.currentSize === i.currentSize);
              const onChangeCurrentSize = (value: string) => {
                const newFavoritesData = favoritesData.map(item => {
                  const iCopy = { ...item };
                  iCopy.currentSize = value;
                  return item.sku === i.sku ? iCopy : item;
                });
                setFavoritesData(newFavoritesData);
              };
              return (
                <div
                  className={s.card}
                  onClick={() => {
                    onClickProduct(i);
                  }}
                >
                  <div style={{ position: 'relative' }}>
                    <img className={s.productImg} src={i.src} alt={i.name}></img>
                    <PiHeartFill
                      size={30}
                      className={s.heartIcon}
                      onClick={e => {
                        onClickDelFromFavorites(e, i);
                      }}
                    />
                  </div>

                  <div className={s.productInfo}>{i.name.toUpperCase()}</div>
                  <div className={s.productInfo}>{i.price.toLocaleString('ru-RU') + ' P.'}</div>
                  <div className={s.productInfo}>{i.kind.toUpperCase()}</div>

                  <div className={errorSku === i.sku ? `${s.selectWrap} ${s.error}` : s.selectWrap} onClick={e => e.stopPropagation()}>
                    <Select items={i.sizeArr} value={i.currentSize} onChange={onChangeCurrentSize} name={i.sku} width={'100%'} isDisabled={false} placeholder={'Выберите размер'} />
                  </div>

                  {isInBasket ? (
                    <div onClick={e => e.stopPropagation()}>
                      <ImgButton isDisabled={false} onClick={onClickGoToBasket}>
                        <div className={s.btnBasket}>
                          <TbCircleCheck size={30} className={s.faIconBasket} />
                          <span className={s.faIconBasket} style={{ marginLeft: '10px' }}>
                            В корзине
                          </span>
                        </div>
                      </ImgButton>
                    </div>
                  ) : (
                    <div onClick={e => e.stopPropagation()}>
                      <ImgButton
                        isDisabled={false}
                        onClick={() => {
                          onClickAddBasket(i);
                        }}
                      >
                        <div className={s.btnBasket}>
                          <PiHandbag size={30} className={s.faIconBasket} />
                          <span className={s.faIconBasket} style={{ marginLeft: '10px' }}>
                            Добавить в корзину
                          </span>
                        </div>
                      </ImgButton>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className={s.content}>
          <div className={s.titileBlock}>
            <div className={s.title}>Избранное</div>
          </div>
          <div className={s.emptyFavorites}>
            <PiHeart size={90} className={s.logo} />

            <div>
              <div className={s.title}>В "Избранном" нет товаров </div>
              <div className={s.greyText}>Чтобы добавить товар в "Избранное", отметь его сердцем </div>
              <ImgButton isDisabled={false} onClick={() => {}}>
                <div className={s.btnStartShop}>
                  <span>ПРОДОЛЖИТЬ ПОКУПКИ</span>
                </div>
              </ImgButton>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
});
