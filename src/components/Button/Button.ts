import styled from "styled-components";

const StyledButton = styled.button`
  background: linear-gradient(180deg, #fdc50f 25%, #fb982f 100%);
  box-shadow: 0 1.25rem 1.5rem 4px rgba(251, 161, 40, 0.42);
  color: white;
  font-size: 1rem;
  padding: 0.75rem 1.5rem;
  border-radius: 32px;
  border: 2px solid var(--orange);
  display: flex;
  align-items: center;
  justify-content: center;

  :hover {
    background: white;
    color: var(--orange);
    cursor: pointer;
  }
`;

export default StyledButton;
