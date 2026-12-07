import React from 'react';
import s from './ProductCardPage.module.css';
import { PiHandbag } from 'react-icons/pi';
import { ImgButton } from '../../components/common/ImgButton/ImgButton';
import { useAppStore } from '../../../store/app.store';
import { Header } from '../../components/Header/Header';
import { Accordion } from '../../components/common/Accordion/Accordion';
import { TbWashOff } from 'react-icons/tb';
import { TbWashTumbleOff } from 'react-icons/tb';
import { TbIroningOff } from 'react-icons/tb';
import { TbWashDryP } from 'react-icons/tb';
import { TbWashDrycleanOff, TbCircleCheck } from 'react-icons/tb';
import { Breadcrumbs } from '../../components/Breadcrumbs/Breadcrumbs';
import { Footer } from '../../components/Footer/Footer';
import { BasketType } from '../../../types/types';

export const ProductCardPage = React.memo(() => {
  const { product, basketData, setBasketData } = useAppStore();

  const findCareImg = (text: string) => {
    if (text === 'Глажение запрещено') {
      return <TbIroningOff size={50} className={s.careIcon} />;
    } else if (text === 'Не отбеливать') {
      return <TbWashTumbleOff size={50} className={s.careIcon} />;
    } else if (text === 'Сухая чистка запрещена') {
      return <TbWashDrycleanOff size={50} className={s.careIcon} />;
    } else if (text === 'Стирка запрещена') {
      return <TbWashOff size={50} className={s.careIcon} />;
    } else if (text === 'Не применять барабанную сушку') {
      return <TbWashDryP size={50} className={s.careIcon} />;
    }
  };

  const onClickAddBasket = () => {
    if (!product) return; // нет товара — нечего добавлять

    const newItem: BasketType = {
      src: product.src,
      price: product.price,
      color: product.color,
      size: product.sizeArr[0],
      sku: product.sku,
      name: product.name,
      count: 1,
      isSelect: true,
    };

    const basketDataCopy: BasketType[] = JSON.parse(JSON.stringify(basketData));
    basketDataCopy.push(newItem);
    setBasketData(basketDataCopy);
  };

  const isInBasket = basketData.find(i => i.sku === product?.sku);
  return (
    <div className={s.wrapper}>
      <Header />
      <Breadcrumbs productName={product?.name} />
      <div className={s.content}>
        <div className={s.photos}>
          <img className={s.mainImg} src={product ? product.src : ''} alt={product ? product.name : ''}></img>

          <div className={s.otherPhotos}>
            {product?.otherPhotos.map(i => {
              return <img className={s.productImg} src={i.src} alt={''}></img>;
            })}
          </div>
        </div>

        <div className={s.info}>
          <div className={s.title}>{product?.name}</div>
          <div className={s.greyText}>{product?.sku}</div>
          <div className={s.price}> {product?.price.toLocaleString('ru-RU') + ' P.'}</div>
          <div className={s.color}>{`ЦВЕТ: ${product?.color}`}</div>

          <div>РАЗМЕР:</div>
          <div className={s.size}>
            {product?.sizeArr.map(i => {
              return <div className={s.sizeItem}>{i}</div>;
            })}
          </div>

          <div className={s.btn}>
            <ImgButton isDisabled={false} onClick={onClickAddBasket}>
              {isInBasket ? (
                <div className={s.btnContent}>
                  <TbCircleCheck size={30} className={s.faIcon} />
                  <span className={s.faIcon} style={{ marginLeft: '10px' }}>
                    В КОРЗИНЕ
                  </span>
                </div>
              ) : (
                <div className={s.btnContent}>
                  <PiHandbag size={30} className={s.faIcon} />
                  <span className={s.faIcon} style={{ marginLeft: '10px' }}>
                    ДОБАВИТЬ В КОРЗИНУ
                  </span>
                </div>
              )}
            </ImgButton>
          </div>

          <div className={s.accordions}>
            <Accordion title={'ХАРАКТЕРИСТИКИ'}>
              <div style={{ textAlign: 'start' }}>{product?.specifications}</div>
            </Accordion>
            <Accordion title={'УХОД ЗА ИЗДЕЛИЕМ'}>
              {product?.care.map(i => {
                return (
                  <div className={s.care}>
                    {findCareImg(i)}
                    <span>{i}</span>
                  </div>
                );
              })}
            </Accordion>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
});
