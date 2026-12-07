import React, { useState } from 'react';
import s from './Accordion.module.css';
import { FiChevronDown } from 'react-icons/fi';

type PropsType = {
  children: any;
  title: string;
};

export const Accordion = React.memo(({ children, title }: PropsType) => {
  const [isOpen, setOpen] = useState(false);
  const toggleItem = () => {
    setOpen(!isOpen);
  };
  const closeAccordion = () => {
    setOpen(false);
  };

  return (
    <div className={s.accordionWrapper}>
      <div className={s.accordionHead} onClick={toggleItem}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
          <div style={{ width: '90%', lineHeight: '1' }}>{title}</div>
          {isOpen ? null : <FiChevronDown size={50} className={s.accIcon} />}
        </div>
      </div>
      {isOpen && <div className={s.audienceAccordionDetails}>{children}</div>}
    </div>
  );
});
