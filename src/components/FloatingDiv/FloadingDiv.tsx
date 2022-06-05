import React from 'react'
import styled from 'styled-components'

const Floating = styled.div`
  display: flex;
  justify-content: space-around;
  align-items: center;
  background: white;
  box-shadow: var(--boxShadow);
  border-radius: 16px;
  min-height: 3rem;
  min-width: 10rem;
  padding: 0.4rem 2rem;

  * {
    position: relative;
  }

  img {
    width: 90px;
  }

  span {
    font-family: sans-serif;
    font-size: 1rem;
  }
`

interface Props {
  image: string;
  text1: string;
  text2: string;
}

const FloadingDiv: React.FC<Props> = ({ image, text1, text2 }) => {
  return (
    <Floating>
      <img src={image} alt="Pisagor boy" />
      <span>
        {text1}
        <br />
        {text2}
      </span>
    </Floating>
  )
}

export default FloadingDiv