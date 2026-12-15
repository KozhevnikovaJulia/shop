import React, { useEffect, useRef, useState } from 'react';
import s from './BasketPage.module.css';
import { Header } from '../../components/Header/Header';
import { Footer } from '../../components/Footer/Footer';
import { useNavigate } from 'react-router-dom';
import { ImgButton } from '../../components/common/ImgButton/ImgButton';
import { HiOutlineArrowLeft, HiOutlineTrash, HiOutlinePlus, HiOutlineMinus } from 'react-icons/hi';
import { FaShopify } from 'react-icons/fa';
import { PiHeart, PiHeartFill } from 'react-icons/pi';
import { useAppStore } from '../../../store/app.store';
import { BasketType, FavoritesType } from '../../../types/types';
import { Checkbox } from '../../components/common/Checkbox/Checkbox';
import { byText } from '../../../helpers/helpers';

export const BasketPage = React.memo(() => {
  const navigate = useNavigate();
  const { basketData, setBasketData, setProduct, setCategory, setCategoryItem, setCatalogTab, favoritesData, setFavoritesData, dict } = useAppStore();
  const [allSelect, setAllSelect] = useState(true);

  const onClickBackShop = () => {
    navigate(-1);
  };

  const onClickDelProduct = (e: any, itemBasket: BasketType) => {
    e.stopPropagation();
    const basketDataCopy = basketData.filter(i => !(i.sku === itemBasket.sku && i.currentSize === itemBasket.currentSize));
    setBasketData(basketDataCopy);
  };
  const onClickAddCount = (itemBasket: BasketType) => {
    const newBasketData = basketData.map(i => {
      const iCopy = { ...i };
      iCopy.count = i.count + 1;
      return i.sku === itemBasket.sku && i.currentSize === itemBasket.currentSize ? iCopy : i;
    });
    setBasketData(newBasketData);
  };
  const onClickReduceCount = (itemBasket: BasketType) => {
    if (itemBasket.count > 1) {
      const newBasketData = basketData.map(i => {
        const iCopy = { ...i };
        iCopy.count = i.count > 0 ? i.count - 1 : 0;
        return i.sku === itemBasket.sku && i.currentSize === itemBasket.currentSize ? iCopy : i;
      });
      setBasketData(newBasketData);
    } else {
      const basketDataCopy = basketData.filter(i => i.sku !== itemBasket.sku);
      setBasketData(basketDataCopy);
    }
  };

  const onCClickProductCheckBox = (itemBasket: BasketType) => {
    const newBasketData = basketData.map(i => {
      const iCopy = { ...i };
      iCopy.isSelect = !i.isSelect;
      return i.sku === itemBasket.sku && i.currentSize === itemBasket.currentSize ? iCopy : i;
    });
    setBasketData(newBasketData);
  };

  const onClickAllCheckbox = (e: any) => {
    const newBasketData = basketData.map(i => {
      const iCopy = { ...i };
      iCopy.isSelect = e.currentTarget.checked;
      return iCopy;
    });
    setAllSelect(e.currentTarget.checked);
    setBasketData(newBasketData);
  };

  const onClickStartShopping = () => {
    navigate('/women');
  };
  const onClickProduct = (productObj: BasketType) => {
    const categorySlug = byText(dict, productObj.category);
    const categoryItemSlug = byText(dict, productObj.categoryItem);

    setProduct(productObj);
    navigate(`/product/${categorySlug}/${categoryItemSlug}`);

    setCategory(productObj.category);
    setCategoryItem(productObj.categoryItem);
    setCatalogTab(`/${productObj.tab}`);
  };

  const onClickAddFavorites = (e: React.MouseEvent, productObj: BasketType) => {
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
  const onClickDelFromFavorites = (e: React.MouseEvent, productObj: BasketType) => {
    e.stopPropagation();
    const favoritesDataCopy = favoritesData.filter(i => i.sku !== productObj.sku);
    setFavoritesData(favoritesDataCopy);
  };
  useEffect(() => {
    const isNotAllSelect = basketData.find(i => i.isSelect === false);

    isNotAllSelect && setAllSelect(false);
    !isNotAllSelect && setAllSelect(true);
  }, [basketData, allSelect]);

  const allProductCount = basketData.reduce((sum, item) => sum + (item.count ?? 0), 0);
  const allProductSum = basketData.reduce((sum, item) => sum + (item.price ?? 0) * (item.count ?? 0), 0);

  return (
    <div className={s.wrapper}>
      <Header />
      {basketData.length > 0 ? (
        <div className={s.content}>
          <div className={s.titileBlock}>
            <div className={s.title}>Корзина</div>

            <ImgButton isDisabled={false} onClick={onClickBackShop}>
              <div className={s.btnContent}>
                <HiOutlineArrowLeft size={30} className={`${s.faIcon} `} />
                <div>
                  Вернуться <br />в магазин
                </div>
              </div>
            </ImgButton>
          </div>

          <div className={s.products}>
            <div className={s.allChe}>
              <Checkbox
                onChangeChecked={e => {
                  onClickAllCheckbox(e);
                }}
                checked={allSelect}
                label={'Выбрать все'}
                id={'allSelect'}
              />
            </div>

            {basketData.map(i => {
              const isLike = favoritesData.find(item => item.sku === i.sku);
              return (
                <div className={s.product}>
                  <Checkbox
                    onChangeChecked={() => {
                      onCClickProductCheckBox(i);
                    }}
                    checked={i.isSelect}
                    label={''}
                    id={i.sku}
                  />
                  <img
                    className={s.productImg}
                    src={i.src}
                    alt={''}
                    onClick={() => {
                      onClickProduct(i);
                    }}
                  ></img>
                  <div className={s.productInfo}>
                    <div className={s.productTitle}>{i?.name}</div>
                    <div className={s.greyText}>{i?.sku}</div>
                    <div className={s.color}>{`ЦВЕТ: ${i.color}`}</div>
                    <div className={s.color}>{`РАЗМЕР: ${i.currentSize}`}</div>
                    <div className={s.price}> {i?.price.toLocaleString('ru-RU') + ' P.'}</div>
                  </div>

                  <div className={s.count}>
                    <HiOutlineMinus
                      size={20}
                      className={s.greyText}
                      onClick={() => {
                        onClickReduceCount(i);
                      }}
                    />
                    <div>{i.count}</div>
                    <HiOutlinePlus
                      size={20}
                      className={s.greyText}
                      onClick={() => {
                        onClickAddCount(i);
                      }}
                    />
                  </div>

                  <div className={s.trash}>
                    <HiOutlineTrash
                      size={30}
                      className={s.greyText}
                      onClick={e => {
                        onClickDelProduct(e, i);
                      }}
                    />
                  </div>

                  <div className={s.like}>
                    {isLike ? (
                      <PiHeartFill
                        size={30}
                        className={s.greyText}
                        onClick={e => {
                          onClickDelFromFavorites(e, i);
                        }}
                      />
                    ) : (
                      <PiHeart
                        size={30}
                        className={s.greyText}
                        onClick={e => {
                          onClickAddFavorites(e, i);
                        }}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className={s.bonuses}>
            <div className={s.title}>Бонусы и скидки</div>

            <ImgButton isDisabled={false} onClick={() => {}}>
              <div className={s.btnStartShop}>
                <span>Применить промокод</span>
              </div>
            </ImgButton>
          </div>

          <div className={s.sum}>
            <div className={s.title}> Сумма заказа</div>
            <div className={s.allSum}>
              <div>{allProductCount} товара на сумму</div>
              <div className={s.price}>{allProductSum.toLocaleString('ru-RU') + ' P.'}</div>
            </div>
            <ImgButton isDisabled={false} onClick={() => {}}>
              <div className={s.btnOrder}>
                <span>Войти и заказать</span>
              </div>
            </ImgButton>
          </div>
        </div>
      ) : (
        <div className={s.content}>
          <div className={s.titileBlock}>
            <div className={s.title}>Корзина</div>
          </div>
          <div className={s.emptyBasket}>
            <FaShopify size={90} className={s.logo} />

            <div>
              <div className={s.title} style={{ marginBottom: '10px' }}>
                В корзину еще ничего не добавлено
              </div>
              <ImgButton isDisabled={false} onClick={onClickStartShopping}>
                <div className={s.btnStartShop}>
                  <span>НАЧАТЬ ПОКУПКИ</span>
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
