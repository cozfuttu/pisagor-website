import React from 'react'
import styled from 'styled-components'

const Floating = styled.div`
  display: flex;
  justify-content: space-around;
  align-items: center;
  background: white;
  box-shadow: var(--boxShadow);
  border-radius: 16px;
  max-height: 4.5rem;
  padding: 0 28px 0 0;

  * {
    position: relative;
  }

  & > img {
    transform: scale(0.4);
  }

  & > span {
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
      <img src={image} alt="Pisagor Logo" />
      <span>
        {text1}
        <br />
        {text2}
      </span>
    </Floating>
  )
}

export default FloadingDiv