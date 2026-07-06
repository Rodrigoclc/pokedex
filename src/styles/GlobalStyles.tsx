import { Global, css } from "@emotion/react";
import { colors, fontWeight, spacing, typography } from "./tokens";

export const GlobalStyles = () => {
  return (
    <Global
      styles={css`
        :root {
          --color-primary: ${colors.primary};
          --color-primary-dark: ${colors.primaryDark};
          --color-primary-light: ${colors.primaryLight};
          --color-background: ${colors.background};
          --color-surface: ${colors.surface};
          --color-border: ${colors.border};
          --color-text-strong: ${colors.textStrong};
          --color-text-default: ${colors.textDefault};
          --color-text-muted: ${colors.textMuted};

          --spacing-xs: ${spacing.xs};
          --spacing-sm: ${spacing.sm};
          --spacing-md: ${spacing.md};
          --spacing-lg: ${spacing.lg};
          --spacing-xl: ${spacing.xl};

          --font-size-h1: ${typography.h1};
          --font-size-h2: ${typography.h2};
          --font-size-h3: ${typography.h3};
          --font-size-body: ${typography.body};
          --font-size-label: ${typography.label};
          --font-size-caption: ${typography.caption};

          --font-weight-regular: ${fontWeight.regular};
          --font-weight-medium: ${fontWeight.medium};
          --font-weight-semibold: ${fontWeight.semibold};
          --font-weight-bold: ${fontWeight.bold};
        }

        * {
          box-sizing: border-box;
        }

        html,
        body,
        #root {
          min-height: 100%;
        }

        body {
          margin: 0;
          background: var(--color-background);
          color: var(--color-text-default);
          font-family:
            Inter,
            Roboto,
            system-ui,
            -apple-system,
            BlinkMacSystemFont,
            "Segoe UI",
            sans-serif;
          font-size: var(--font-size-body);
        }

        button,
        input,
        select,
        textarea {
          font: inherit;
        }

        img {
          display: block;
          max-width: 100%;
        }
      `}
    />
  );
};
