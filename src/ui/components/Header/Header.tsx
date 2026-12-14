import React, { useEffect, useState } from 'react';
import s from './Header.module.css';
import { useLocation, useNavigate } from 'react-router-dom';
import { GrMenu } from 'react-icons/gr';
import { PiMagnifyingGlass, PiHeart, PiHandbag, PiUser } from 'react-icons/pi';
import { FaShopify } from 'react-icons/fa';
import { ImgButton } from '../common/ImgButton/ImgButton';
import { Bar } from '../Bar/Bar';
import { useAppStore } from '../../../store/app.store';
import { BarSearch } from '../BarSearch/BarSearch';

type PropsType = {
  tabsVisible?: boolean;
};

export const Header = React.memo(({ tabsVisible }: PropsType) => {
  const pathName = useLocation().pathname;
  const navigate = useNavigate();
  const { basketData, favoritesData } = useAppStore();
  const [isScrolled, setIsScrolled] = useState(false);
  const [barVisible, setBarVisible] = useState(false);
  const [barSearchVisible, setBarSearchVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      if (scrollTop > 1) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const onClickBasket = () => {
    navigate('/basket');
  };
  const onClickLike = () => {
    navigate('/favorites');
  };
  const onClickTab = (name: string) => {
    navigate(`/${name}`);
  };
  const onClickBurger = () => {
    setBarVisible(true);
  };
  const onClickSearh = () => {
    setBarSearchVisible(true);
  };
  const findHeaderView = () => {
    if (barVisible) {
      return <Bar barVisible={barVisible} setBarVisible={setBarVisible} />;
    } else if (tabsVisible) {
      return (
        <div className={`${s.bar} ${isScrolled ? s.white : ''}`}>
          <div className={s.barContent}>
            <div className={s.tabs}>
              <ImgButton isDisabled={false} onClick={onClickBurger}>
                <GrMenu size={30} className={`${s.faIcon} ${isScrolled ? s.white : ''}`} />
              </ImgButton>
              <div
                className={`${pathName === '/women' ? s.tab : s.tabNotActive} ${isScrolled ? s.white : ''}`}
                onClick={() => {
                  onClickTab('women');
                }}
              >
                ЖЕНЩИНЫ
              </div>
              <div
                className={`${pathName === '/men' ? s.tab : s.tabNotActive} ${isScrolled ? s.white : ''}`}
                onClick={() => {
                  onClickTab('men');
                }}
              >
                МУЖЧИНЫ
              </div>
              <div
                className={`${pathName === '/kids' ? s.tab : s.tabNotActive} ${isScrolled ? s.white : ''}`}
                onClick={() => {
                  onClickTab('kids');
                }}
              >
                ДЕТИ
              </div>
            </div>

            <div className={s.logo}>
              <FaShopify size={60} className={s.logo} />
            </div>
            <div className={s.btns}>
              <ImgButton isDisabled={false} onClick={onClickSearh}>
                <PiMagnifyingGlass size={30} className={`${s.faIcon} ${isScrolled ? s.white : ''}`} />
              </ImgButton>

              <ImgButton isDisabled={false} onClick={() => {}}>
                <div className={s.btnContent}>
                  <PiUser size={30} className={`${s.faIcon} ${isScrolled ? s.white : ''}`} />
                  <span className={`${s.faIcon} ${isScrolled ? s.white : ''}`}>Войти</span>
                </div>
              </ImgButton>

              <div className={s.imgButton}>
                <ImgButton isDisabled={false} onClick={onClickLike}>
                  <PiHeart size={30} className={`${s.faIcon} ${isScrolled ? s.white : ''}`} />
                  {favoritesData.length > 0 && <span className={s.badge}>{favoritesData.length > 99 ? '99+' : favoritesData.length}</span>}
                </ImgButton>
              </div>

              <div className={s.imgButton}>
                <ImgButton isDisabled={false} onClick={onClickBasket}>
                  <PiHandbag size={30} className={`${s.faIcon} ${isScrolled ? s.white : ''}`} />
                  {basketData.length > 0 && <span className={s.badge}>{basketData.length > 99 ? '99+' : basketData.length}</span>}
                </ImgButton>
              </div>
            </div>
          </div>
        </div>
      );
    } else {
      return (
        <div className={`${s.bar} ${s.white} ${s.border}`}>
          <div className={s.barContent}>
            <ImgButton isDisabled={false} onClick={onClickBurger}>
              <GrMenu size={30} className={`${s.faIcon} ${s.white}`} />
            </ImgButton>

            <div className={s.logo}>
              <FaShopify size={60} className={s.logo} />
            </div>
            <div className={s.btns}>
              <ImgButton isDisabled={false} onClick={onClickSearh}>
                <PiMagnifyingGlass size={30} className={`${s.faIcon} ${s.white}`} />
              </ImgButton>

              <ImgButton isDisabled={false} onClick={() => {}}>
                <div className={s.btnContent}>
                  <PiUser size={30} className={`${s.faIcon} ${s.white}`} />
                  <span className={`${s.faIcon} ${s.white}`}>Войти</span>
                </div>
              </ImgButton>

              <div className={s.imgButton}>
                <ImgButton isDisabled={false} onClick={onClickLike}>
                  <PiHeart size={30} className={`${s.faIcon} ${s.white}`} />
                  {favoritesData.length > 0 && <span className={s.badge}>{favoritesData.length > 99 ? '99+' : favoritesData.length}</span>}
                </ImgButton>
              </div>

              <div className={s.imgButton}>
                <ImgButton isDisabled={false} onClick={onClickBasket}>
                  <PiHandbag size={30} className={`${s.faIcon} ${s.white}`} />
                  {basketData.length > 0 && <span className={s.badge}>{basketData.length > 99 ? '99+' : basketData.length}</span>}
                </ImgButton>
              </div>
            </div>
          </div>
        </div>
      );
    }
  };

  return (
    <>
      {findHeaderView()}
      {barSearchVisible && <BarSearch barVisible={barSearchVisible} setBarVisible={setBarSearchVisible} />}
    </>
  );
});
