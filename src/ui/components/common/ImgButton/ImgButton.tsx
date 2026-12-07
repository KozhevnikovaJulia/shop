import React from 'react';
import s from './ImgButton.module.css';

type PropsType = {
  onClick: () => void;
  isDisabled?: boolean;
  children: any;
};

export const ImgButton = React.memo(({ onClick, children, isDisabled }: PropsType) => {
  return (
    <button className={s.btn} onClick={onClick} disabled={isDisabled}>
      {children}
    </button>
  );
});
