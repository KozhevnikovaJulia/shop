import React, { useState, useRef, useEffect, useCallback } from 'react';
import s from './HorisontalSelect.module.css';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

type PropsType = {
  options: Array<string>;
  value?: string;
  onChange?: (value: string) => void;
  width?: number | string;
};

export const HorizontalSelect = ({ options, value, onChange, width }: PropsType) => {
  const [selectedValue, setSelectedValue] = useState(value || options[0] || '');
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  // Синхронизация с внешним value
  useEffect(() => {
    if (value !== undefined) {
      setSelectedValue(value);
    }
  }, [value]);

  // Прокрутка к выбранному элементу при монтировании
  useEffect(() => {
    const selectedElement = itemRefs.current.get(selectedValue);
    if (selectedElement && scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const offset = selectedElement.offsetLeft - container.offsetWidth / 2 + selectedElement.offsetWidth / 2;
      container.scrollTo({ left: offset, behavior: 'smooth' });
    }
  }, [selectedValue]);

  const handleSelect = (option: string) => {
    setSelectedValue(option);
    onChange?.(option);

    // Прокрутка к выбранному элементу
    const element = itemRefs.current.get(option);
    if (element && scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const offset = element.offsetLeft - container.offsetWidth / 2 + element.offsetWidth / 2;
      container.scrollTo({ left: offset, behavior: 'smooth' });
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    const scrollAmount = container.offsetWidth * 0.7;
    const target = direction === 'left' ? container.scrollLeft - scrollAmount : container.scrollLeft + scrollAmount;

    container.scrollTo({ left: target, behavior: 'smooth' });
  };

  // Обновление состояния стрелок (можно добавить для красоты)
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const handleScroll = useCallback(() => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    setCanScrollLeft(container.scrollLeft > 10);
    setCanScrollRight(container.scrollLeft < container.scrollWidth - container.offsetWidth - 10);
  }, []);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      handleScroll();
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, [handleScroll]);

  return (
    <div className={s.horizontalSelect} style={{ width: width }}>
      <FiChevronLeft size={30} className={s.faIcon} onClick={() => scroll('left')} />
      <div className={s.horizontalSelectContainer} ref={scrollContainerRef}>
        <div className={s.horizontalSelectList}>
          {options.map(option => (
            <div
              key={option}
              ref={el => {
                if (el) itemRefs.current.set(option, el);
                else itemRefs.current.delete(option);
              }}
              className={selectedValue === option ? `${s.horizontalSelectItem} ${s.horizontalSelectItemSelected}` : s.horizontalSelectItem}
              onClick={() => handleSelect(option)}
            >
              {option}
            </div>
          ))}
        </div>
      </div>
      <FiChevronRight size={30} className={s.faIcon} onClick={() => scroll('right')} />
    </div>
  );
};
