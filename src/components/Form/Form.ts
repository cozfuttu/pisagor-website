import styled from "styled-components";

const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2rem;
  flex: 0.6;
  max-width: 35%;
  min-width: 250px;

  & > button {
    align-self: flex-start;
  }
`;

export default StyledForm;
