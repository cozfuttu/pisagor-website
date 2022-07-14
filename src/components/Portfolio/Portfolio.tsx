import React from 'react'
import styled from 'styled-components'
import { Swiper, SwiperSlide } from 'swiper/react'

import 'swiper/css'

const StyledPortfolio = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 70vh;

  & span:nth-of-type(1) {
    color: var(--black);
    font-size: 2rem;
    font-weight: bold;
  }

  & span:nth-of-type(2) {
    color: var(--orange);
    font-size: 2.5rem;
    font-weight: bold;
  }

  & .slider {
    overflow: visible !important;
  }

  & .portfolio-slider {
    margin-top: 3rem;
    width: 100%;
  }
  
  & img {
    width: 25rem;
    filter: drop-shadow(-12px 15px 13px rgba(0, 0, 0, 0.25));
  }
`

const Portfolio = () => {
  return (
    <StyledPortfolio>
      <span>Recent Projects</span>
      <span>Portfolio</span>

      <Swiper spaceBetween={30} slidesPerView={3} grabCursor className='portfolio-slider'>
        <SwiperSlide>
          <img src="img/polypulsar_gamma.png" alt="Polypulsar Gamma" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="img/icecolony.png" alt="Ice Colony" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="img/ravcube.png" alt="Ravcube Finance" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="img/battlemancers.png" alt="Battlemancers" />
        </SwiperSlide>
      </Swiper>
    </StyledPortfolio>
  )
}

export default Portfolio