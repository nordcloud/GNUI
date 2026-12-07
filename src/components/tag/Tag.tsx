import * as React from "react";
import styled, { css } from "styled-components";
import { space } from "styled-system";
import theme from "../../theme";
import { SingleColors, ThemeColors } from "../../theme/config";
import { SVGIcon, SVGIconProps } from "../svgicon";
import { tagBaseStyles, tagTextSpacing } from "./tagStyles";
import { checkColor } from "./utils";

type TagProps = {
  color?: SingleColors | ThemeColors | (string & {});
  colorText?: SingleColors;
  text?: string;
  icon?: SVGIconProps["name"];
  onClick?: () => void;
  onCloseClick?: () => void;
  showClose?: boolean;
  isTransparent?: boolean;
};

export const StyledTag = styled.div<TagProps>`
  ${tagBaseStyles};

  float: left;

  .tag-icon,
  .tag-close-button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 1rem;
    height: 1rem;
  }

  .tag-text {
    ${tagTextSpacing};
  }

  .tag-icon {
    margin: 0;
    padding: ${theme.spacing.spacing01};
  }

  .tag-close-button {
    border-radius: ${theme.radius.xxl};
    background: ${theme.color.interactive.secondaryActive};
    margin: ${theme.spacing.spacing01};

    svg {
      width: 0.625rem;
      height: 0.625rem;
    }
  }

  &:hover {
    cursor: pointer;
  }

  ${({ isTransparent }) =>
    isTransparent &&
    css`
      background: transparent;
    `}

  ${({ icon }) =>
    icon &&
    css`
      .tag-text {
        margin-left: 0;
      }
    `}
    
  ${({ showClose }) =>
    showClose &&
    css`
      .tag-text {
        margin-right: ${theme.spacing.spacing01};
      }
    `}
    
  ${({ color }) =>
    color &&
    css`
      background: ${checkColor(color)};
      color: ${theme.color.text.text04};
      svg {
        fill: ${theme.color.text.text04};
      }
      .tag-close-button {
        filter: brightness(90%);
        background: ${checkColor(color)};
      }

      &:hover {
        filter: brightness(95%);
        background: ${checkColor(color)};
      }
      &:active {
        filter: brightness(90%);
        background: ${checkColor(color)};
      }
    `}
  ${({ colorText }) =>
    colorText &&
    css`
      color: ${theme.colors[colorText]};
    `}
  ${space}
`;

export function Tag({
  color,
  colorText,
  text,
  icon,
  onClick,
  showClose,
  isTransparent,
  onCloseClick,
  ...props
}: TagProps) {
  return (
    <StyledTag
      color={color}
      colorText={colorText}
      icon={icon}
      showClose={showClose}
      isTransparent={isTransparent}
      onClick={onCloseClick ? undefined : onClick}
      {...props}
    >
      {icon && (
        <div className="tag-icon">
          <SVGIcon name={icon} size="sm" />
        </div>
      )}
      {text && <div className="tag-text">{text}</div>}
      {showClose && (
        <div className="tag-close-button">
          <SVGIcon name="close" size="sm" onClick={onCloseClick} />
        </div>
      )}
    </StyledTag>
  );
}
