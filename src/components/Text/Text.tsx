import { fontSizes } from 'components/Theme/config'
import styled from 'styled-components'
import { space } from 'styled-system'
import { TextProps } from './types'

const getFontSize = ({ variant = "m", fontSize }: TextProps) => {
  return fontSize || fontSizes[variant]
}

/**
 * Font-size is in rem as number.
 */
const Text = styled.div<TextProps>`
  color: ${p => p.color || p.theme.colors.text};
  font-size: ${getFontSize}rem;
  ${space}
`

export default Text