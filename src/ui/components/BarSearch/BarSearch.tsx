import React, { useEffect, useMemo, useState } from 'react';
import s from './BarSearch.module.css';
import { IoMdClose } from 'react-icons/io';
import { useParams } from 'react-router-dom';
import { useAppStore } from '../../../store/app.store';
import { PiMagnifyingGlass, PiHeart, PiHandbag, PiUser } from 'react-icons/pi';
import { ImgButton } from '../common/ImgButton/ImgButton';
import { InputText } from '../common/InputText/InputText';
import { CarouselProductCard } from '../products/CarouselProductCard/CarouselProductCard';
import { Carousel } from '../common/Carousel/Carousel';
const data = require('../../../assets/data/data.json');

type PropsType = {
  barVisible: boolean;
  setBarVisible: (value: boolean) => void;
};

export const BarSearch = React.memo(({ barVisible, setBarVisible }: PropsType) => {
  const { catalogTab } = useAppStore();
  const params = useParams();
  const [searchText, setSearchText] = useState('');

  const handleOverlayClick = () => {
    setBarVisible(false);
  };
  const onClickCloseBar = () => {
    setBarVisible(false);
  };

  const handleContentClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  const onChangeValueForFilter = (value: string) => {
    setSearchText(value);
  };

  useEffect(() => {
    if (!barVisible) setSearchText('');
  }, [barVisible]);

  const filteredProducts = useMemo(() => {
    const query = searchText.trim().toLowerCase();
    if (!query) return [];

    return (data as any[]).filter(p => [p.name, p.sku, p.categoryItem, p.color].some(field => field?.toLowerCase().includes(query)));
  }, [searchText]);

  return (
    <div className={barVisible ? s.bar + ' ' + s.active : s.bar} onClick={handleOverlayClick}>
      <div className={s.barContent} onClick={handleContentClick}>
        <IoMdClose size={30} className={s.icon} onClick={onClickCloseBar} />
        <PiMagnifyingGlass size={30} className={`${s.faIcon}`} />

        <div className={s.filterBlock}>
          <InputText value={searchText} onChange={onChangeValueForFilter} name={'searchText'} widthInputText={'100%'} liveChange type={'text'} />

          {
            <div className={s.resultBlock}>
              <Carousel data={filteredProducts} isSearchBlock />
            </div>
          }
        </div>
      </div>
    </div>
  );
});
