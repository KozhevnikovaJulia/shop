import React, { useEffect, useState } from 'react';
import s from './Footer.module.css';
import { FaYoutube } from 'react-icons/fa';
import { FaVk } from 'react-icons/fa';
import { FaTelegramPlane } from 'react-icons/fa';

export const Footer = React.memo(() => {
  return (
    <div className={s.footer}>
      <div className={s.footerContent}>
        <div className={s.linksBlock}>
          <div className={s.titleLink}>Покупателю</div>
          <div className={s.link}>Акции</div>
          <div className={s.link}>Доставка</div>
          <div className={s.link}>Оплата</div>
          <div className={s.link}>Обмен и возврат</div>
          <div className={s.link}>Размеры</div>
          <div className={s.link}>Подарочная катра</div>
          <div className={s.link}>Вопросы и ответы</div>
          <div className={s.link}>Уход за одеждой</div>
          <div className={s.link}>Блог</div>
        </div>

        <div className={s.linksBlock}>
          <div className={s.titleLink}>Клубная прграмма</div>
          <div className={s.link}>Частные вопросы</div>
          <div className={s.link}>Правила участия</div>
          <div className={s.link}>Стать участником</div>
          <div className={s.link}>Виды карт</div>
        </div>

        <div className={s.linksBlock}>
          <div className={s.titleLink}>О компании</div>
          <div className={s.link}>Новости</div>
          <div className={s.link}>Адреса магазинов</div>
          <div className={s.link}>Публичная аферта</div>
          <div className={s.link}>Пользовательское соглашение</div>
          <div className={s.link}>Политика конфиденциальности</div>
        </div>

        <div className={s.linksBlock}>
          <div className={s.titleLink}>Shop</div>
          <div className={s.titleLink}>8 800 777-4-999</div>

          <div className={s.footerIcons}>
            <div className={s.footerIcon}>
              <FaYoutube size={30} className={s.icon} />
            </div>

            <div className={s.footerIcon}>
              <FaVk size={30} className={s.icon} />
            </div>

            <div className={s.footerIcon}>
              <FaTelegramPlane size={30} className={s.icon} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});
