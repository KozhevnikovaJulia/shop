import { useState } from 'react';
import s from './Carousel.module.css';
import ReactSimplyCarousel from 'react-simply-carousel';
import { FiChevronRight } from 'react-icons/fi';
import { FiChevronLeft } from 'react-icons/fi';
import { CarouselLookCard } from '../../looks/CarouselLookCard/CarouselLookCard';
import { CarouselProductCard } from '../../products/CarouselProductCard/CarouselProductCard';

type PropsType = {
  data: Array<any>;
  isLooks?: boolean;
};

export const Carousel = ({ data, isLooks }: PropsType) => {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  return (
    <div style={{ position: 'relative' }}>
      <ReactSimplyCarousel
        activeSlideIndex={activeSlideIndex}
        onRequestChange={setActiveSlideIndex}
        itemsToShow={1}
        itemsToScroll={1}
        forwardBtnProps={{
          style: {
            backgroundColor: 'inherit',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            position: 'absolute',
            right: '50px',
            top: '40%',
            zIndex: 1000,
          },
          children: <FiChevronRight size={50} className={s.faIcon} />,
        }}
        backwardBtnProps={{
          style: {
            backgroundColor: 'inherit',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            position: 'absolute',
            left: '50px',
            top: '40%',
            zIndex: 1000,
          },
          children: <FiChevronLeft size={50} className={s.faIcon} />,
        }}
        responsiveProps={[
          {
            itemsToShow: 4,
            itemsToScroll: 1,
            minWidth: 768,
          },
        ]}
        speed={200}
        easing="linear"
      >
        {data.map(i => {
          return <div>{isLooks ? <CarouselLookCard productObj={i} /> : <CarouselProductCard productObj={i} />}</div>;
        })}
      </ReactSimplyCarousel>
    </div>
  );
};
