import { InputHTMLAttributes, MutableRefObject } from "react";
import styled from "styled-components";

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  font-size: 16px;
  max-width: 90%;
  min-width: 250px;
  width: 464px;
  height: 62px;
`

const StyledLabel = styled.label`
`

const StyledInput = styled.input`
  border: 4px solid ${p => p.theme.colors.secondary};
  border-radius: 4px;
  background: #0000;
  color: ${p => p.theme.colors.text};
  width: 100%;
  height: 100%;
`

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  ref?: MutableRefObject<HTMLInputElement>
}

const Input: React.FC<InputProps> = ({ label, ref, ...props }) => {
  return (
    <Wrapper>
      <StyledLabel htmlFor={props.id}>{label}</StyledLabel>
      <StyledInput {...props} ref={ref} />
    </Wrapper>
  )
}

export default Input