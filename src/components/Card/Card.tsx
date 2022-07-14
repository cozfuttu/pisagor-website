import React from 'react'
import styled from 'styled-components'

const StyledCard = styled.div`
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 1rem;
  background: rgba(255,255,255, 0.26);
  border: 7px solid var(--orangeCard);
  box-shadow: var(--boxShadow);
  border-radius: 20px;
  padding: 2rem 3rem;
  min-width: 8rem;
`

interface CardProps {
  emoji: string;
  heading: string;
  details: string;
}

const Card: React.FC<CardProps> = ({ emoji, heading, details }) => {
  return (
    <StyledCard>
      <img src={`img/${emoji}.png`} alt={`${emoji}`} />
      <span>{heading}</span>
      <span>{details}</span>
    </StyledCard>
  )
}

export default Card