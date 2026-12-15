import React, { useEffect, useState } from 'react';
import s from './Bar.module.css';
import { IoMdClose } from 'react-icons/io';
import { useLocation, useNavigate } from 'react-router-dom';
import { DataItemType } from '../../../types/types';
import { useAppStore } from '../../../store/app.store';
import { byText } from '../../../helpers/helpers';
import { useMediaQuery } from '../../../hooks/useMediaQuery';
const category = require('../../../assets/data/category.json');

type PropsType = {
  barVisible: boolean;
  setBarVisible: (value: boolean) => void;
};

export const Bar = React.memo(({ barVisible, setBarVisible }: PropsType) => {
  const pathName = useLocation().pathname;
  const { setCategory, setCategoryItem, catalogTab, setCatalogTab, dict } = useAppStore();
  const navigate = useNavigate();

  const isMobile = useMediaQuery('(max-width: 800px)');

  const onClickCloseBar = () => {
    setBarVisible(false);
  };

  const onClickTab = (value: string) => {
    setCatalogTab(value);
  };

  const categoryMen = Array.isArray(category) ? category.filter((i: DataItemType) => i.tab === 'men') : [];
  const categoryWomen = Array.isArray(category) ? category.filter((i: DataItemType) => i.tab === 'women') : [];
  const categoryKids = Array.isArray(category) ? category.filter((i: DataItemType) => i.tab === 'kids') : [];

  const findCarrentCategory = () => {
    if (catalogTab === '/women') {
      return categoryWomen[0];
    } else if (catalogTab === '/men') {
      return categoryMen[0];
    } else {
      return categoryKids[0];
    }
  };

  const handleOverlayClick = () => {
    setBarVisible(false);
  };

  const handleContentClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  const onClickCategory = (category: string) => {
    const tab = catalogTab?.replace('/', '') || 'women';
    const categorySlug = byText(dict, category);

    navigate(`/catalog/${tab}/${categorySlug}`);
    setCategory(category);
    setCategoryItem('');
    setBarVisible(false);
  };

  const onClickCategoryItem = (category: string, categoryItem: string) => {
    const tab = catalogTab?.replace('/', '') || 'women';
    const categorySlug = byText(dict, category);
    const categoryItemSlug = byText(dict, categoryItem);

    // Переход с правильными параметрами
    navigate(`/catalog/${tab}/${categorySlug}/${categoryItemSlug}`);
    setCategory(category);
    setCategoryItem(categoryItem);
    setBarVisible(false);
  };

  useEffect(() => {
    if (pathName === '/women' || pathName === '/men' || pathName === '/kids') {
      setCatalogTab(pathName);
    }
  }, [pathName, setCatalogTab]);

  // useEffect(() => {
  //   if (!barVisible) return;

  //   const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth;
  //   const prevOverflow = document.body.style.overflow;
  //   const prevPaddingRight = document.body.style.paddingRight;

  //   document.body.style.overflow = 'hidden';
  //   if (scrollBarWidth > 0) {
  //     document.body.style.paddingRight = `${scrollBarWidth}px`;
  //   }

  //   return () => {
  //     document.body.style.overflow = prevOverflow;
  //     document.body.style.paddingRight = prevPaddingRight;
  //   };
  // }, [barVisible]);

  return (
    <div className={barVisible ? s.bar + ' ' + s.active : s.bar} onClick={handleOverlayClick}>
      <div className={s.barContent} onClick={handleContentClick}>
        <div className={s.tabs}>
          {!isMobile && <IoMdClose size={30} className={s.icon} onClick={onClickCloseBar} />}

          <div
            className={`${catalogTab === '/women' ? s.tab : s.tabNotActive} `}
            onClick={() => {
              onClickTab('/women');
            }}
          >
            ЖЕНЩИНЫ
          </div>
          <div
            className={`${catalogTab === '/men' ? s.tab : s.tabNotActive} `}
            onClick={() => {
              onClickTab('/men');
            }}
          >
            МУЖЧИНЫ
          </div>
          <div
            className={`${catalogTab === '/kids' ? s.tab : s.tabNotActive} `}
            onClick={() => {
              onClickTab('/kids');
            }}
          >
            ДЕТИ
          </div>
        </div>

        <div className={s.categories}>
          <div className={s.category}>
            <div
              className={s.title}
              onClick={() => {
                onClickCategory('Новинки');
              }}
            >
              NEW
            </div>
          </div>
          <div className={s.category}>
            <div
              className={s.title}
              onClick={() => {
                onClickCategory('Одежда');
              }}
            >
              ОДЕЖДА
            </div>
            {findCarrentCategory()['Одежда'].map((i: any, index: number) => {
              return (
                <div
                  key={index}
                  className={s.categoryItem}
                  onClick={() => {
                    onClickCategoryItem('Одежда', i);
                  }}
                >
                  {i}
                </div>
              );
            })}
          </div>
          <div className={s.category}>
            <div
              className={s.title}
              onClick={() => {
                onClickCategory('Аксессуары');
              }}
            >
              АКСЕССУАРЫ
            </div>
            {findCarrentCategory()['Аксессуары'].map((i: any, index: number) => {
              return (
                <div
                  key={index}
                  className={s.categoryItem}
                  onClick={() => {
                    onClickCategoryItem('Аксессуары', i);
                  }}
                >
                  {i}
                </div>
              );
            })}
          </div>
          <div className={s.category}>
            <div
              className={s.title}
              onClick={() => {
                onClickCategory('Обувь');
              }}
            >
              ОБУВЬ
            </div>

            {findCarrentCategory()['Обувь'].map((i: any, index: number) => {
              return (
                <div
                  key={index}
                  className={s.categoryItem}
                  onClick={() => {
                    onClickCategoryItem('Обувь', i);
                  }}
                >
                  {i}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
});
