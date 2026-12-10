import React, { useEffect, useMemo, useState } from 'react';
import s from './CatalogPage.module.css';
import { Header } from '../../components/Header/Header';
import { Breadcrumbs } from '../../components/Breadcrumbs/Breadcrumbs';
import { useAppStore } from '../../../store/app.store';
import { DataItemType, TabKey } from '../../../types/types';
import { CarouselProductCard } from '../../components/products/CarouselProductCard/CarouselProductCard';
import { useNavigate, useParams } from 'react-router-dom';
import { bySlug, byText, filterProducts } from '../../../helpers/helpers';
import { ScrollToTop } from '../../components/common/ScrollToTop/ScrollToTop';
import { Footer } from '../../components/Footer/Footer';
import { Select } from '../../components/common/Select/Select';
import { HorizontalSelect } from '../../components/common/HorisontalSelect/HorisontalSelect';
import { BarFilters } from '../../components/BarFilters/BarFilters';
import { filters } from '../../../assets/data/data';
const data = require('../../../assets/data/data.json');

const categoryData = require('../../../assets/data/category.json');

export const CatalogPage = React.memo(() => {
  const navigate = useNavigate();
  const { category, catalogTab, dict, filtersData, setFiltersData } = useAppStore();
  const [filter, setFilter] = useState('По популярности');
  const [barFiltersVisible, setBarFiltersVisible] = useState(false);

  const params = useParams();
  const tab = params.tab || catalogTab?.replace('/', '') || 'women';

  const currentCategory = params.category ? bySlug(dict, params.category) : category;
  const currentCategoryItem = params.categoryItem ? bySlug(dict, params.categoryItem) : '';

  const currentData = useMemo(() => {
    const base = data.filter((i: DataItemType) => i.tab === tab && i.category === currentCategory);
    return params.categoryItem ? base.filter((i: DataItemType) => i.categoryItem === currentCategoryItem) : base;
  }, [tab, currentCategory, currentCategoryItem, params.categoryItem]);

  const onChangeSelect = (value: string) => {
    setFilter(value);

    const filtersDataCopy = JSON.parse(JSON.stringify(filtersData));
    filtersDataCopy['sort'] = value;
    setFiltersData(filtersDataCopy);
  };

  const currentCategoryObj = categoryData.filter((i: DataItemType) => i.tab === tab)[0];
  const categoryItemsArr = currentCategoryObj[category];

  const currentDataFiltered = useMemo(() => filterProducts(currentData, filtersData, tab as TabKey), [currentData, filtersData, tab]);

  const onClickFilters = () => {
    setBarFiltersVisible(true);
  };

  const onChangeCategoryItem = (value: string) => {
    if (!currentCategory) return;

    const categorySlug = byText(dict, currentCategory);
    const categoryItemSlug = byText(dict, value);

    if (!categorySlug || !categoryItemSlug) return;

    navigate(`/catalog/${tab}/${categorySlug}/${categoryItemSlug}`);
  };

  useEffect(() => {
    if (!barFiltersVisible) return;

    const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth;
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;

    document.body.style.overflow = 'hidden';
    if (scrollBarWidth > 0) {
      document.body.style.paddingRight = `${scrollBarWidth}px`;
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
    };
  }, [barFiltersVisible]);

  const isFiltersSelect = filtersData.sort !== 'По популярности' || filtersData.category.length > 0 || filtersData.size.length > 0 || filtersData.color.length > 0 || filtersData.price !== null;

  return (
    <div className={s.wrapper}>
      <Header />
      {barFiltersVisible && <BarFilters barVisible={barFiltersVisible} setBarVisible={setBarFiltersVisible} currentData={currentData} />}
      <Breadcrumbs />
      <div className={s.content}>
        <div className={s.settings}>
          <HorizontalSelect options={categoryItemsArr} value={currentCategoryItem} onChange={onChangeCategoryItem} width={'500px'} />

          <div className={s.filter}>
            <span style={{ position: 'relative' }} onClick={onClickFilters}>
              Фильтры
              {isFiltersSelect && <span className={s.badge} />}
            </span>

            <Select items={filters} value={filtersData['sort']} onChange={onChangeSelect} name={'filterSort'} width={'220px'} isDisabled={false} />
          </div>
        </div>

        <div className={s.products}>
          {currentDataFiltered.map((i: DataItemType) => {
            return <CarouselProductCard productObj={i} />;
          })}
        </div>
      </div>
      <ScrollToTop />
      <Footer />
    </div>
  );
});
