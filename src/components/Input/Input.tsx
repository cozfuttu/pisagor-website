import { InputHTMLAttributes, MutableRefObject } from "react";
import styled from "styled-components";

const InputWrapper = styled.div<{ small?: boolean }>`
  display: flex;
  flex-direction: column;
  font-size: 16px;
  max-width: 90%;
  min-width: ${p => p.small ? '75px' : '250px'};
  width: ${p => p.small ? "100px" : "464px"};
  height: 62px;
`

const StyledLabel = styled.label`
`

const StyledInput = styled.input<{ wrong?: boolean }>`
  border: 4px solid ${p => p.wrong ? p.theme.colors.fail : p.theme.colors.secondary};
  border-radius: 4px;
  background: ${p => p.wrong ? `${p.theme.colors.fail}33` : '#0000'};
  color: ${p => p.theme.colors.text};
  width: 100%;
  height: 100%;
`

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  small?: boolean
  ref?: MutableRefObject<HTMLInputElement | null>
  wrong?: boolean
}

export const Input: React.FC<InputProps> = ({ label, ref, small, wrong, ...props }) => {
  return (
    <InputWrapper small={small}>
      <StyledLabel htmlFor={props.id}>{label}</StyledLabel>
      <StyledInput {...props} ref={ref} wrong={wrong} />
    </InputWrapper>
  )
}

const CheckboxWrapper = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  font-size: 16px;
`

const StyledCheckbox = styled.input`
  width: 2.4rem;
  height: 2.4rem;
`

export const Checkbox: React.FC<InputProps> = ({ label, ref, ...props }) => {
  return (
    <CheckboxWrapper>
      <StyledCheckbox type="checkbox" {...props} ref={ref} />
      <StyledLabel htmlFor={props.id}>{label}</StyledLabel>
    </CheckboxWrapper>
  )
}