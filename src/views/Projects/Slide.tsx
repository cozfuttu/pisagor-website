import { Button, Flex, SlideProps, Text } from 'components'
import { ModalContext } from 'context/modalContext'
import React from 'react'
import { useContext } from 'react'
import styled from 'styled-components'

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

const Slide: React.FC<SlideProps> = ({ imageUri, title, details }) => {
  const ctx = useContext(ModalContext)

  const handleClick = () => {
    ctx.handleShow({ title, details, imageUri })
  }

  return (
    <StyledSlide>
      <img src={`img/${imageUri}.webp`} alt={imageUri} />
      <SlideRow >
        <Text variant='l' color='secondary' bold>{title}</Text>
        <Button variant='secondary' onClick={handleClick}>Learn More</Button>
      </SlideRow>
    </StyledSlide>
  )
}

export default Slide