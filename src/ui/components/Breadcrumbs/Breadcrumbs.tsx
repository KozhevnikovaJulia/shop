import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import s from './Breadcrumbs.module.css';
import { useAppStore } from '../../../store/app.store';
import { byText } from '../../../helpers/helpers';

type BreadcrumbItem = {
  label: string;
  path: string;
  onClick?: () => void;
};

type PropsType = {
  productName?: string;
};

const routeLabels: { [key: string]: string } = {
  '/': 'Главная',
  '/women': 'Женщины',
  '/men': 'Мужчины',
  '/kids': 'Дети',
  '/basket': 'Корзина',
};

// Транслитерация для URL (упрощенная)

export const Breadcrumbs = ({ productName }: PropsType) => {
  const location = useLocation();
  const { catalogTab, category, categoryItem, dict, setCategoryItem, setCategory } = useAppStore();

  const items: BreadcrumbItem[] = [];

  // 1. Всегда добавляем "Главную"
  items.push({ label: 'Главная', path: '/' });

  // 2. Определяем базовый путь и название вкладки
  const basePath = catalogTab || '/women';
  const tabLabel = routeLabels[basePath] || 'Женщины';

  // 3. Добавляем вкладку (Женщины/Мужчины/Дети)
  items.push({ label: tabLabel, path: basePath });

  // 4. Если есть категория и подкатегория - строим полный путь
  if (category && categoryItem) {
    // Транслитерируем названия для URL
    const categorySlug = byText(dict, category);
    const categoryItemSlug = byText(dict, categoryItem);

    // Полный путь: /catalog/muzhchiny/odezhda/bryuki
    const fullPath = `/catalog/${basePath.replace('/', '')}/${categorySlug}/${categoryItemSlug}`;

    // Добавляем категорию (Одежда, Аксессуары, Обувь)
    items.push({
      label: category,
      path: `/catalog/${basePath.replace('/', '')}/${categorySlug}`,
    });

    // Добавляем подкатегорию (Жилеты, Рубашки и т.д.)
    items.push({
      label: categoryItem,
      path: fullPath,
    });
  } else if (category) {
    // Только категория
    const categorySlug = byText(dict, category);
    items.push({
      label: category,
      path: `/catalog/${basePath.replace('/', '')}/${categorySlug}`,
      onClick: () => {
        setCategoryItem('');
      },
    });
  }

  // 5. Если это страница товара - добавляем название
  if (location.pathname === '/product' && productName) {
    items.push({ label: productName, path: '/product' });
  }

  // 6. Удаляем дубликаты
  const uniqueItems = items.filter((item, index, self) => index === self.findIndex(t => t.label === item.label));

  return <BreadcrumbsList items={uniqueItems} />;
};

const BreadcrumbsList = ({ items }: { items: BreadcrumbItem[] }) => {
  return (
    <nav aria-label="Breadcrumb" className={s.breadcrumb}>
      <ol className={s.list}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.path + item.label} className={s.item}>
              <>
                <Link to={item.path} className={s.link} onClick={item.onClick}>
                  {item.label}
                </Link>
                {!isLast && <span className={s.separator}>/</span>}
              </>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
