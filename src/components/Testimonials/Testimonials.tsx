import React from 'react'
import styled from 'styled-components'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination } from 'swiper'
import { Blur } from '../Blur'

import 'swiper/css'
import 'swiper/css/pagination'

const StyledTestimonials = styled.section`
  padding: 0 3rem;
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-top: 7rem;
  gap: 2rem;
  position: relative;

  & .swiper {
    width: 100%;
    height: 70%;
  }

  & .swiper-slide {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`

const Heading = styled.div`
  align-items: start;

  & > * {
    font-size: 2rem;
    font-weight: bold;
  }

  & > :nth-child(2) {
    color: var(--orange)
  }
`

const Testimonial = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-evenly;
  padding: 2rem;
  width: 30rem;
  height: 12rem;
  background: rgba(255,255,255,0.26);
  border: 7px solid var(--blueCard);
  box-shadow: var(--boxShadow);
  border-radius: 20px;

  & > img {
    width: 6rem;
    height: 6rem;
    border-radius: 100%;
  }

  & > span {
    color: var(--gray);
  }
`

const Testimonials = () => {
  const clients = [
    {
      img: 'img/profile1.jpg',
      review: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum eaque quos error deleniti expedita adipisci officiis pariatur repudiandae quod odit? Incidunt officia voluptate possimus adipisci repellendus unde, magnam facilis corrupti?"
    },
    {
      img: 'img/profile2.jpg',
      review: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum eaque quos error deleniti expedita adipisci officiis pariatur repudiandae quod odit? Incidunt officia voluptate possimus adipisci repellendus unde, magnam facilis corrupti?"
    },
    {
      img: 'img/profile3.jpg',
      review: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum eaque quos error deleniti expedita adipisci officiis pariatur repudiandae quod odit? Incidunt officia voluptate possimus adipisci repellendus unde, magnam facilis corrupti?"
    },
    {
      img: 'img/profile4.jpg',
      review: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum eaque quos error deleniti expedita adipisci officiis pariatur repudiandae quod odit? Incidunt officia voluptate possimus adipisci repellendus unde, magnam facilis corrupti?"
    },
  ]
  return (
    <StyledTestimonials>
      <Heading>
        <span>Clients always get</span>
        <span>&nbsp;Exceptional work &nbsp;</span>
        <span>from me...</span>
        <Blur style={{ background: 'var(--purple)', left: '38rem', top: '16rem' }} />
        <Blur style={{ background: 'skyblue', left: '9rem', top: '0' }} />
      </Heading>

      <Swiper modules={[Pagination]} slidesPerView={1} pagination={{ clickable: true }}>

        {clients.map((client) => (
          <SwiperSlide key={client.img}>
            <Testimonial>
              <img src={client.img} alt={client.img.slice(5, 12)} />
              <span>{client.review}</span>
            </Testimonial>
          </SwiperSlide>
        ))}

      </Swiper>
    </StyledTestimonials>
  )
}

export default Testimonials