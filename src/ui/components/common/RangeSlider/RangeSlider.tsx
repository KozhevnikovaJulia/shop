import React, { useCallback, useEffect, useRef, useState } from 'react';
import s from './RangeSlider.module.css';

type PropsType = {
  min: number;
  max: number;
  value: { from: number; to: number };
  onChange: (value: { from: number; to: number }) => void;
  step?: number;
  debounceMs?: number;
};

export const RangeSlider = React.memo(({ min, max, value, onChange, step = 1, debounceMs = 0 }: PropsType) => {
  const [from, setFrom] = useState(value.from);
  const [to, setTo] = useState(value.to);
  const debounceRef = useRef<number | null>(null);

  // синхронизация с внешним value (например, при сбросе фильтров)
  useEffect(() => {
    setFrom(value.from);
    setTo(value.to);
  }, [value.from, value.to]);

  const clamp = (v: number) => Math.min(max, Math.max(min, v));

  const emit = useCallback(
    (nextFrom: number, nextTo: number) => {
      if (debounceMs <= 0) {
        onChange({ from: nextFrom, to: nextTo });
        return;
      }
      if (debounceRef.current) window.clearTimeout(debounceRef.current);
      debounceRef.current = window.setTimeout(() => {
        onChange({ from: nextFrom, to: nextTo });
      }, debounceMs);
    },
    [onChange, debounceMs],
  );

  useEffect(() => {
    return () => {
      if (debounceRef.current) window.clearTimeout(debounceRef.current);
    };
  }, []);

  const onFromChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = Math.min(clamp(Number(e.target.value)), to);
    setFrom(next);
    emit(next, to);
  };

  const onToChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = Math.max(clamp(Number(e.target.value)), from);
    setTo(next);
    emit(from, next);
  };

  // проценты для закрашенной дорожки
  const range = max - min || 1;
  const leftPct = ((from - min) / range) * 100;
  const rightPct = ((to - min) / range) * 100;

  return (
    <div className={s.wrapper}>
      <div className={s.values}>
        <span> от {from}</span>
        <span>до {to}</span>
      </div>

      <div className={s.slider}>
        <div className={s.track} />
        <div className={s.trackFill} style={{ left: `${leftPct}%`, right: `${100 - rightPct}%` }} />

        <input type="range" className={s.thumb} min={min} max={max} step={step} value={from} onChange={onFromChange} aria-label="Минимальная цена" />
        <input type="range" className={s.thumb} min={min} max={max} step={step} value={to} onChange={onToChange} aria-label="Максимальная цена" />
      </div>
    </div>
  );
});
