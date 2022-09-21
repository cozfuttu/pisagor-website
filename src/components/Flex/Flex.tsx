import styled from 'styled-components'
import { flexbox, space, maxWidth } from 'styled-system'
import { FlexProps } from './types'

const getGap = ({ gap }: FlexProps) => {
  return gap || 0
}

const Flex = styled.div<FlexProps>`
  display: flex;
  gap: ${getGap}rem;
  ${flexbox}
  ${space}
  ${maxWidth}

  &::-webkit-scrollbar {
    background-color: #fff3;
    border-radius: 8px;
    width: 8px;
  }

  &::-webkit-scrollbar-thumb {
    background: ${(p) => p.theme.gradients.primaryGradient};
    border-radius: 8px;
  }
`

export default Flex
