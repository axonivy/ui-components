import { disabled } from '@/styles/disabled';
import { slideDownAndFade, slideLeftAndFade, slideRightAndFade, slideUpAndFade } from '@/styles/keyframes.css';
import { vars } from '@/styles/theme.css';
import { style } from '@vanilla-extract/css';

export const trigger = style({
  cursor: 'pointer',
  padding: vars.padding.input,
  fontSize: 12,
  height: 36,
  borderRadius: vars.border.r1,
  border: vars.dynamic.inputBorder,
  background: vars.color.n25,
  color: vars.color.body,
  display: 'inline-flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: vars.size.s1,
  outline: 'none',
  width: '100%',
  userSelect: 'none',
  ':disabled': disabled,
  ':focus': {
    border: vars.border.active
  }
});

export const triggerIcon = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  fontSize: 16,
  lineHeight: 1
});

export const scrollButton = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: vars.size.s1,
  left: 0,
  right: 0,
  zIndex: 1,
  backgroundColor: vars.color.background,
  selectors: {
    '&[data-direction="up"]': { top: 0 },
    '&[data-direction="down"]': { bottom: 0 }
  }
});

export const content = style({
  maxHeight: 'min(var(--available-height), 20rem)',
  width: 'var(--anchor-width)',
  backgroundColor: vars.color.background,
  padding: 0,
  zIndex: 10,
  boxShadow: vars.shadow.editor,
  borderRadius: vars.border.r2,
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
  position: 'relative',
  border: vars.border.basic,
  animationDuration: '200ms',
  selectors: {
    '&[data-open][data-side="top"]': {
      animationName: slideDownAndFade
    },
    '&[data-open][data-side="right"]': {
      animationName: slideLeftAndFade
    },
    '&[data-open][data-side="bottom"]': {
      animationName: slideUpAndFade
    },
    '&[data-open][data-side="left"]': {
      animationName: slideRightAndFade
    }
  },
  '@media': {
    '(prefers-reduced-motion)': {
      animation: 'none'
    }
  }
});

export const viewport = style({
  minHeight: 0,
  overflowY: 'auto',
  padding: vars.size.s1
});

export const label = style({
  padding: vars.size.s2,
  paddingLeft: '2rem',
  fontWeight: 'bold'
});

export const item = style({
  display: 'flex',
  position: 'relative',
  padding: vars.size.s2,
  paddingLeft: '2rem',
  alignItems: 'center',
  height: 31,
  outline: 0,
  userSelect: 'none',
  selectors: {
    '&[data-highlighted]': {
      background: vars.color.p50
    },
    '&[data-selected]': {
      background: vars.color.p300,
      color: vars.color.background
    },
    '&[data-disabled]': disabled
  }
});

export const itemIcon = style({
  display: 'flex',
  position: 'absolute',
  left: '0.5rem',
  justifyContent: 'center',
  alignItems: 'center',
  width: '0.875rem',
  height: '0.875rem'
});

export const seperator = style({
  marginBlock: vars.size.s1,
  marginInline: `calc(-1 * ${vars.size.s1})`,
  height: 1,
  backgroundColor: vars.color.n200
});

export const basicSelectItemLabel = style({
  whiteSpace: 'nowrap',
  overflow: 'auto',
  textOverflow: 'ellipsis'
});
