import React, { useState, useEffect } from 'react';
import s from './Select.module.css';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';

type SelectPropsType = {
  items: Array<string>;
  value: string;
  onChange: (item: string, name: string) => void;
  name: string;
  width?: number | string;
  isDisabled?: boolean;
};

export const Select = React.memo(({ items, value, onChange, name, width, isDisabled }: SelectPropsType) => {
  const [selectListVisible, setSelectListVisible] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState(value);
  const onClickSelect = () => {
    setSelectListVisible(!selectListVisible);
  };

  useEffect(() => {
    setSelectedCategories(value);
  }, [value]);
  return (
    <div className={s.select}>
      <input className={s.select__input} type="hidden" name={name} />
      <div className={isDisabled ? `${s.select__head} ${s.disabled}` : s.select__head} onClick={onClickSelect} style={{ width: width }}>
        {selectedCategories}
        {selectListVisible ? <FiChevronUp size={30} className={s.icon} /> : <FiChevronDown size={30} className={s.icon} />}
      </div>
      <ul className={s.select__list} style={selectListVisible ? { display: 'inLine' } : { display: 'none' }}>
        {items.map((item, index) => (
          <li
            key={index}
            className={s.select__item}
            onClick={() => {
              setSelectedCategories(item);
              setSelectListVisible(false);
              onChange(item, name);
            }}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
});
