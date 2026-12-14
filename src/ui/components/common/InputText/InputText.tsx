import React, { useState, useEffect, DetailedHTMLProps, InputHTMLAttributes } from 'react';
import s from './InputText.module.css';

type DefaultInputPropsType = DetailedHTMLProps<InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>;

type InputTextPropsType = Omit<DefaultInputPropsType, 'onChange' | 'value' | 'onBlur'> & {
  value: string;
  onChange: (value: string) => void;
  onBlur?: React.FocusEventHandler<HTMLInputElement | HTMLTextAreaElement>;
  name: string;
  widthInputText?: number | string;
  heightInputText?: number | string;
  placeholder?: string;
  isArea?: boolean;
  magnifyingGlass?: boolean;
  textIndent?: string;
  type?: string;
  setType?: (value: 'text' | 'password') => void;
  liveChange?: boolean;
};

export const InputText = React.memo(({ value, onChange, onBlur, name, widthInputText, placeholder, heightInputText, isArea, textIndent, type, liveChange, ...restProps }: InputTextPropsType) => {
  const [title, setTitle] = useState<string>(value ?? '');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const newValue = e.currentTarget.value;
    setTitle(newValue);
    if (liveChange) onChange(newValue);
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    onBlur?.(e);
    if (!liveChange) onChange(title);
  };

  useEffect(() => {
    setTitle(value ?? '');
  }, [value]);

  return (
    <div style={{ position: 'relative', width: widthInputText }}>
      <input type={type} name={name} value={title} onChange={handleChange} onBlur={handleBlur} className={s.input} style={{ width: '100%', height: heightInputText, textIndent }} placeholder={placeholder} {...restProps} />
    </div>
  );
});
