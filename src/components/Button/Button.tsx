import { ReactNode } from "react";
import styled from "styled-components";

const StyledButton = styled.button<{ secondary?: boolean }>`
  display: flex;
  background: ${p => (p.secondary ? '#0055' : p.theme.colors.primaryButton)};
  box-shadow: 0px 2px 4px 4px rgba(74, 60, 148, 0.5);
  border-radius: 4px;
  border-image: ${p => p.secondary ? p.theme.colors.primaryButton : 'none'} 1;
  padding: 1.6rem 3.2rem;
  font-weight: bold;
  font-size: 1.6rem;
  color: white;
  border-width: ${p => p.secondary ? '4px' : 'none'};
  border-style: ${p => p.secondary ? 'solid' : 'none'};
  cursor: pointer;
  transition: all 100ms linear;

  &:disabled {
    background: #eee;
    color: #666;
  }

  &:hover {
    box-shadow: 0px 2px 4px 12px rgba(74, 60, 148, 0.5);
  }

  &:active {
    box-shadow: 0px 2px 4px 12px rgba(70, 148, 60, 0.5);
  }
`;

const Button: React.FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <StyledButton>
      {children}
    </StyledButton>
  )
}

export default Button;
