import React from 'react'
import styled from 'styled-components'

const StyledExperience = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 5rem;
  height: 30vh;
  margin-bottom: 8rem;
`

const Achievement = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;

  & > :nth-child(3) {
    color: var(--orange);
  }
`

const Circle = styled.div`
  width: 4rem;
  height: 4rem;
  background: white;
  border-radius: 100%;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 2rem;

  &::before {
    border-radius: 100%;
    content: '';
    background-image: linear-gradient(to bottom, #87e6fb 0%, #ffc908);
    position: absolute;
    top: -8px;
    left: -8px;
    bottom: -8px;
    right: -8px;
    box-shadow: var(--boxShadow);
    z-index: -1;
  }
`

const Experience = () => {
  return (
    <StyledExperience>
      <Achievement>
        <Circle>30+</Circle>
        <span>years</span>
        <span>Experience</span>
      </Achievement>
      <Achievement>
        <Circle>4+</Circle>
        <span>completed</span>
        <span>Projects</span>
      </Achievement>
      <Achievement>
        <Circle>3+</Circle>
        <span>companies</span>
        <span>work</span>
      </Achievement>
    </StyledExperience>
  )
}

export default Experience