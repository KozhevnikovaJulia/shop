import React, { useEffect, useMemo, useState } from 'react';
import s from './BarFilters.module.css';
import { IoMdClose } from 'react-icons/io';
import { useParams } from 'react-router-dom';
import { useAppStore } from '../../../store/app.store';
import { FiChevronDown } from 'react-icons/fi';
import { filters, categoryData } from '../../../assets/data/data';
import { CategoryKey, DataItemType, DraftFilters, TabKey } from '../../../types/types';
import { RangeSlider } from '../common/RangeSlider/RangeSlider';
import { getAllColors, getAllSizes, getDefaultFilters } from '../../../helpers/helpers';
import { ImgButton } from '../common/ImgButton/ImgButton';

type PropsType = {
  barVisible: boolean;
  setBarVisible: (value: boolean) => void;
  currentData: Array<DataItemType>;
};

export const BarFilters = React.memo(({ barVisible, setBarVisible, currentData }: PropsType) => {
  const { category, catalogTab, filtersData, setFiltersData } = useAppStore();
  const params = useParams();
  const tab = params.tab || catalogTab?.replace('/', '') || 'women';

  const [sortOpen, setSortOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [sizeOpen, setSizeOpen] = useState(false);
  const [colorOpen, setColorOpen] = useState(false);

  const defaultFilters = useMemo(() => getDefaultFilters(), []);
  const [currentFiltersData, setCurrentFiltersData] = useState<DraftFilters>(() => {
    const price = filtersData.price ?? defaultFilters.price;
    return { ...filtersData, price };
  });
  const currentCategoryObj = categoryData[tab as TabKey];
  const categoryItemsArr = currentCategoryObj[category as CategoryKey];

  const handleOverlayClick = () => {
    setBarVisible(false);
  };
  const onClickCloseBar = () => {
    setBarVisible(false);
  };

  const handleContentClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  const onChangeFiltersData = (itemsName: 'category' | 'color' | 'size' | 'sort', item: string) => {
    const filtersDataCopy = JSON.parse(JSON.stringify(currentFiltersData));

    if (itemsName === 'sort') {
      filtersDataCopy[itemsName] = item;
    } else {
      filtersDataCopy[itemsName].push(item);
    }
    setCurrentFiltersData(filtersDataCopy);
  };

  const onClickCleanFilter = (itemsName: 'category' | 'color' | 'size' | 'sort' | 'price' | 'all') => {
    setCurrentFiltersData(prev => {
      const copy = structuredClone(prev);
      if (itemsName === 'sort') copy.sort = defaultFilters.sort;
      else if (itemsName === 'price') copy.price = defaultFilters.price;
      else if (itemsName === 'all') return structuredClone(defaultFilters);
      else copy[itemsName] = [];
      return copy;
    });
  };

  const onClickReset = () => {
    const reset = structuredClone(defaultFilters);
    setCurrentFiltersData(reset);
    setFiltersData({ ...reset, price: null }); // ← сразу в store
    setBarVisible(false);
  };
  const onClickApply = () => {
    setFiltersData(currentFiltersData);
    setBarVisible(false);
  };

  const sizes = useMemo(() => getAllSizes(currentData), []);
  const colors = useMemo(() => getAllColors(currentData), []);

  return (
    <div className={barVisible ? s.bar + ' ' + s.active : s.bar} onClick={handleOverlayClick}>
      <div className={s.barContent} onClick={handleContentClick}>
        <IoMdClose size={30} className={s.icon} onClick={onClickCloseBar} />

        <div className={s.title}>Фильтры и сортировка</div>

        <div className={s.block}>
          <div className={s.subTitle}>
            <div className={s.closeFilter}>
              Сортировать
              {currentFiltersData['sort'] !== 'По популярности' && (
                <IoMdClose
                  size={30}
                  className={s.closeIcon}
                  onClick={() => {
                    onClickCleanFilter('sort');
                  }}
                />
              )}
            </div>

            <FiChevronDown size={30} style={{ transform: sortOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: '0.3s' }} className={s.chevron} onClick={() => setSortOpen(v => !v)} />
          </div>
          <div className={s.itemsRow}>
            <div className={sortOpen ? s.items + ' ' + s.itemsOpen : s.items}>
              {filters.map(i => {
                const isSelectedItem = currentFiltersData['sort'] === i ? true : false;
                return (
                  <span
                    className={isSelectedItem ? `${s.itemSelect} ${s.item}` : s.item}
                    onClick={() => {
                      onChangeFiltersData('sort', i);
                    }}
                  >
                    {i}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* <div className={s.block}>
          <div className={s.subTitle}>
            <div className={s.closeFilter}>
              Кaтегория
              {filtersData['category'].length !== 0 && (
                <IoMdClose
                  size={30}
                  className={s.closeIcon}
                  onClick={() => {
                    onClickCleanFilter('category');
                  }}
                />
              )}
            </div>
            <FiChevronDown size={30} style={{ transform: categoryOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: '0.3s' }} className={s.chevron} onClick={() => setCategoryOpen(v => !v)} />
          </div>
          <div className={s.itemsRow}>
            <div className={categoryOpen ? s.items + ' ' + s.itemsOpen : s.items}>
              {categoryItemsArr.map(i => {
                const isSelectedItem = filtersData['category'].find(item => item === i) ? true : false;
                return (
                  <span
                    className={isSelectedItem ? `${s.itemSelect} ${s.item}` : s.item}
                    onClick={() => {
                      onChangeFiltersData('category', i);
                    }}
                  >
                    {i}
                  </span>
                );
              })}
            </div>
          </div>
        </div> */}

        <div className={s.block}>
          <div className={s.subTitle}>
            <div className={s.closeFilter}>
              Размер
              {currentFiltersData['size'].length !== 0 && (
                <IoMdClose
                  size={30}
                  className={s.closeIcon}
                  onClick={() => {
                    onClickCleanFilter('size');
                  }}
                />
              )}
            </div>
            <FiChevronDown size={30} style={{ transform: sizeOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: '0.3s' }} className={s.chevron} onClick={() => setSizeOpen(v => !v)} />
          </div>
          <div className={s.itemsRow}>
            <div className={sizeOpen ? s.items + ' ' + s.itemsOpen : s.items}>
              {sizes.map(i => {
                const isSelectedItem = currentFiltersData['size'].find(item => item === i) ? true : false;
                return (
                  <span
                    className={isSelectedItem ? `${s.itemSelect} ${s.item}` : s.item}
                    onClick={() => {
                      onChangeFiltersData('size', i);
                    }}
                  >
                    {i}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        <div className={s.block}>
          <div className={s.subTitle}>
            <div className={s.closeFilter}>
              Цвет
              {currentFiltersData['color'].length !== 0 && (
                <IoMdClose
                  size={30}
                  className={s.closeIcon}
                  onClick={() => {
                    onClickCleanFilter('color');
                  }}
                />
              )}
            </div>
            <FiChevronDown size={30} style={{ transform: colorOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: '0.3s' }} className={s.chevron} onClick={() => setColorOpen(v => !v)} />
          </div>
          <div className={s.itemsRow}>
            <div className={colorOpen ? s.items + ' ' + s.itemsOpen : s.items}>
              {colors.map(i => {
                const isSelectedItem = currentFiltersData['color'].find(item => item === i) ? true : false;
                return (
                  <span
                    className={isSelectedItem ? `${s.itemSelect} ${s.item}` : s.item}
                    onClick={() => {
                      onChangeFiltersData('color', i);
                    }}
                  >
                    {i}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        <div className={s.block}>
          <div className={s.subTitle}>
            <div className={s.closeFilter}>
              Цена
              {(currentFiltersData['price'].from !== 0 || currentFiltersData['price'].to !== 5000) && (
                <IoMdClose
                  size={30}
                  className={s.closeIcon}
                  onClick={() => {
                    onClickCleanFilter('price');
                  }}
                />
              )}
            </div>
          </div>

          <div>
            <RangeSlider min={defaultFilters.price.from} max={defaultFilters.price.to} step={100} value={currentFiltersData.price} onChange={price => setCurrentFiltersData({ ...currentFiltersData, price })} debounceMs={200} />
          </div>
        </div>

        <div className={s.btns}>
          <ImgButton isDisabled={false} onClick={onClickApply}>
            <div className={s.btnContent}>
              <span className={s.faIcon}>ПОКАЗАТЬ ТОВАРЫ</span>
            </div>
          </ImgButton>
          <ImgButton isDisabled={false} onClick={onClickReset}>
            <div className={s.btnContent}>
              <span className={s.faIcon}>СБРОСИТЬ</span>
            </div>
          </ImgButton>
        </div>
      </div>
    </div>
  );
});
