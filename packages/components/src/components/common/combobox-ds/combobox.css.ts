import { disabled } from '@/styles/disabled';
import { slideDownAndFade, slideLeftAndFade, slideRightAndFade, slideUpAndFade } from '@/styles/keyframes.css';
import { vars } from '@/styles/theme.css';
import { style } from '@vanilla-extract/css';

export const content = style({
  maxHeight: 'min(var(--available-height), 20rem)',
  width: 'var(--anchor-width)',
  backgroundColor: vars.color.background,
  padding: 0,
  zIndex: 10,
  boxShadow: vars.shadow.editor,
  borderRadius: vars.border.r2,
  overflow: 'auto',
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

export const item = style({
  padding: vars.size.s2,
  outline: 0,
  userSelect: 'none',
  selectors: {
    '&[data-highlighted]': {
      background: vars.color.p50
    },
    '&[data-state="checked"]': {
      background: vars.color.p300,
      color: vars.color.background
    },
    '&[data-disabled]': disabled
  }
});
