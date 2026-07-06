import { Global, css } from "@emotion/react";
import { colors } from './tokens'

export const GlobalStyles = () => {
  return (
    <Global
      styles={css`
        :root {
        --color-primary: ${colors.primary};
        }
      `}
    />
  );
};
