import React from 'react'
import { Scrollbar } from 'swiper'
import { Swiper, SwiperSlide } from 'swiper/react'

import "swiper/css";
import "swiper/css/scrollbar";
import { Flex } from 'components/Flex';
import { Text } from 'components/Text';
import { Button } from 'components/Button';
import styled from 'styled-components';
import { breakpoints } from 'components/Theme/config';

export interface SlideProps {
  imgUri: string;
  title: string;
  details: string;
}

const StyledSwiper = styled(Swiper)`
  & .swiper-scrollbar {
    background: #fff4;
  }

  & .swiper-scrollbar-drag {
    background: ${p => p.theme.gradients.primaryGradientHorizontal}
  }

  & .styled-slide {
    padding: 2.5rem;
  }
 
  & .swiper-wrapper {
      & > div:nth-child(2n) > div {
        border-color: ${p => p.theme.colors.primary};
        & > div > div {
          color: ${p => p.theme.colors.primary};
        }
      }
    }
`

const StyledSlide = styled.div`
  border: 4px solid ${p => p.theme.colors.secondary};
  border-radius: 8px;
  background: ${p => p.theme.colors.cardBackgroundColor};
  img {
    width: 100%;
  }
`

const SlideRow = styled(Flex)`
  justify-content: space-between;
  align-items: center;
  margin-top: 1rem;
  padding: 2rem;

  ${p => p.theme.mediaQueries.m} {
    flex-direction: column;
    gap: 2rem;
  }
`

const sliderBreakpoints = {
  [breakpoints.s * 16]: {
    slidesPerView: 1,
  },
  [breakpoints.m * 16]: {
    slidesPerView: 2
  },
  [breakpoints.l * 16]: {
    slidesPerView: 3
  }
}

interface SliderProps {
  slides: SlideProps[];
  onClick?: (p?: any) => void;
}

const Slider: React.FC<SliderProps> = ({ slides, onClick }) => {
  const swiperSlides = slides.map((slide) => {
    return (
      <SwiperSlide className='styled-slide' key={slide.imgUri}>
        <StyledSlide>
          <img src={`img/${slide.imgUri}.webp`} alt={slide.imgUri} />
          <SlideRow >
            <Text variant='l' color='secondary' bold>{slide.title}</Text>
            <Button variant='secondary' onClick={() => onClick && onClick(slide)}>Learn More</Button>
          </SlideRow>
        </StyledSlide>
      </SwiperSlide>
    )
  }
  )

  return (
    <StyledSwiper
      modules={[Scrollbar]}
      scrollbar={{ draggable: true, hide: false }}
      grabCursor
      breakpoints={sliderBreakpoints}
    >
      {swiperSlides}
    </StyledSwiper>
  )
}

export default Slider