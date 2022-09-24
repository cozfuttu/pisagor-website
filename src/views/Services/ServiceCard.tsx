import { Button, Text } from 'components';
import React from 'react'
import styled, { keyframes } from 'styled-components'

const animate = keyframes`
	0% {
		background-position: 0 0;
    box-shadow: none;
	}
	50% {
		background-position: 300% 0;
    box-shadow: inset 0 0 32px 32px #3681aa,
                inset 0 0 64px 64px #4a3c94;
                
	}
	100% {
		background-position: 0 0;
    box-shadow: none;
	}
`

const StyledCard = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  text-align: center;
  border: 2px solid ${p => p.theme.colors.textGray};
  border-radius: 8px;
  background: ${p => p.theme.colors.cardBackgroundColor};
  gap: 0.6rem;
  padding: 1.5rem 1rem;
  transition: all 200ms linear;
  position: relative;
  width: 220px;
  height: 380px;

  :hover {
    z-index: 20;
  }

  & > img {
    max-height: 96px;
    max-width: 75%;
    color: ${p => p.theme.colors.primary}
  }

  &:hover:before, &:hover:after {
    content: "";
    position: absolute;
    top: -2px;
    left: -2px;
    background: linear-gradient(90deg, ${p => `${p.theme.colors.primary}22`}, ${p => `${p.theme.colors.secondary}22`});
    background-size: 400%;
    width: calc(100% + 4px);
    height: calc(100% + 4px);
    z-index: -1;
    animation: ${animate} 20s linear infinite;
  }
`

export interface CardProps {
  type: string;
  imageUri: string;
  title: string;
  description: string;
}

const ServiceCard: React.FC<CardProps> = ({ type, imageUri, title, description }) => {
  return (
    <StyledCard>
      <Text color="textGray" mb={4} style={{ alignSelf: 'flex-start', fontSize: '16px' }}>{type}</Text>
      <img src={`img/${imageUri}.svg`} alt={imageUri} />
      <Text mt={1} style={{ fontSize: '16px' }}>{title}</Text>
      <Text color='primary' style={{ fontSize: '16px' }} mb={32}>{description}</Text>
      {/*       <Button variant="secondary" mt={40} mb={16}>Learn More</Button> */}
    </StyledCard>
  )
}

export default ServiceCard