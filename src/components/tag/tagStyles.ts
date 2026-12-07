import { css } from "styled-components";
import theme from "../../theme";

export const tagBaseStyles = css`
  display: flex;
  align-items: center;
  padding: 0;
  font-size: ${theme.fontSizes.sm};
  line-height: 1.5rem;
  background: ${theme.color.interactive.secondary};
  border-radius: ${theme.radius.xxl};
  margin: 0 4px 4px 0;

  &:hover {
    background: ${theme.color.interactive.secondaryHover};
  }

  &:active {
    background: ${theme.color.interactive.secondaryActive};
  }
`;

export const tagTextSpacing = css`
  margin: 0 ${theme.spacing.spacing03};
`;
