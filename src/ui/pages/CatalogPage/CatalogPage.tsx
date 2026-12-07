import React, { useState } from 'react';
import s from './CatalogPage.module.css';
import { Header } from '../../components/Header/Header';
import { Breadcrumbs } from '../../components/Breadcrumbs/Breadcrumbs';
import { useAppStore } from '../../../store/app.store';
import { DataItemType } from '../../../types/types';
import { CarouselProductCard } from '../../components/products/CarouselProductCard/CarouselProductCard';
import { useParams } from 'react-router-dom';
import { decodeSlug } from '../../../helpers/helpers';
import { ScrollToTop } from '../../components/common/ScrollToTop/ScrollToTop';
import { Footer } from '../../components/Footer/Footer';
import { Select } from '../../components/common/Select/Select';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { HorizontalSelect } from '../../components/common/HorisontalSelect/HorisontalSelect';
const data = require('../../../assets/data/data.json');
const categoryData = require('../../../assets/data/category.json');

export const CatalogPage = React.memo(() => {
  const { category, categoryItem, catalogTab } = useAppStore();
  const [filter, setFilter] = useState('По популярности');

  const params = useParams();
  const tab = params.tab || catalogTab?.replace('/', '') || 'women';
  const currentCategory = params.category ? decodeSlug(params.category) : category;
  const currentCategoryItem = params.categoryItem ? decodeSlug(params.categoryItem) : categoryItem;

  const isCategoryItemPage = categoryItem !== '' ? true : false;

  const currentData = isCategoryItemPage ? data.filter((i: DataItemType) => i.tab === tab && i.category === currentCategory && i.categoryItem === currentCategoryItem) : data.filter((i: DataItemType) => i.tab === tab && i.category === currentCategory);

  const onChangeSelect = (value: string) => {
    setFilter(value);
  };
  const currentCategoryObj = categoryData.filter((i: DataItemType) => i.tab === tab)[0];
  const categoryItemsArr = currentCategoryObj[category];
  return (
    <div className={s.wrapper}>
      <Header />
      <Breadcrumbs />
      <div className={s.content}>
        <div className={s.settings}>
          <HorizontalSelect options={categoryItemsArr} value={currentCategoryItem} onChange={() => {}} width={'500px'} />

          <div className={s.filter}>
            <span>Фильтры</span>
            <Select items={['По популярности', 'По новизне', 'По возрастанию цены', 'По убыванию цены']} value={filter} onChange={onChangeSelect} name={'filter'} width={'200px'} isDisabled={false} />
          </div>
        </div>

        <div className={s.products}>
          {currentData.map((i: DataItemType) => {
            return <CarouselProductCard productObj={i} />;
          })}
        </div>
      </div>
      <ScrollToTop />
      <Footer />
    </div>
  );
});
