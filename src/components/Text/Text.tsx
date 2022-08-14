import { fontSizes } from 'components/Theme/config'
import styled from 'styled-components'
import { space } from 'styled-system'
import { TextProps } from './types'

const getFontSize = ({ fontSize, variant = "m" }: TextProps) => {
  return fontSize || fontSizes[variant]
}

/**
 * Font-size is in rem as number.
 * Using variant instead of fontSize is recommended.
 */
const Text = styled.div<TextProps>`
  color: ${p => p.color ? p.theme.colors[p.color] : p.theme.colors.text};
  font-size: ${getFontSize}rem;
  font-weight: ${p => p.bold ? 'bold' : '400'};
  white-space: pre-wrap;

  & > i, & > b {
    color: ${p => p.theme.colors.secondary};
  }
  ${space}
`

export default Text