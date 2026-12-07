import React, { useEffect, useState } from 'react';
import s from './Tabs.module.css';
import { IoMdClose } from 'react-icons/io';

type PropsType = {
  barVisible: boolean;
  setBarVisible: (value: boolean) => void;
};

export const Tabs = React.memo(({ barVisible, setBarVisible }: PropsType) => {
  const onClickCloseBar = () => {
    setBarVisible(false);
  };

  return (
    <div
      className={barVisible ? s.bar + ' ' + s.active : s.bar}
      onClick={() => {
        setBarVisible(false);
      }}
    >
      <div className={s.barContent}>
        <div>
          <IoMdClose size={50} className={s.icon} onClick={onClickCloseBar} />
        </div>
      </div>
    </div>
  );
});
