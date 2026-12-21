import { vars } from '@/styles/theme.css';
import { globalStyle, style } from '@vanilla-extract/css';

export const browserDialog = style({
  height: '80vh',
  '@media': {
    '(max-height: 600px)': {
      height: 'calc(100dvh - 16px)',
      maxHeight: 'calc(100dvh - 16px)',
      padding: '12px',
      gap: '8px',
      overflow: 'auto'
    },
    '(max-height: 480px)': {
      padding: '8px',
      gap: '6px'
    }
  }
});

globalStyle(`${browserDialog} .ui-dialog-title`, {
  '@media': {
    '(max-height: 480px)': {
      fontSize: '14px'
    }
  }
});

globalStyle(`${browserDialog} > button:last-child`, {
  '@media': {
    '(max-height: 480px)': {
      top: '0.25rem',
      right: '0.25rem'
    }
  }
});

export const browserView = style({
  display: 'flex',
  flex: '1 1 0',
  flexDirection: 'column',
  minHeight: 0,
  overflow: 'hidden'
});

globalStyle(`${browserView} .ui-tabs-trigger`, {
  '@media': {
    '(max-height: 480px)': {
      paddingBlock: '4px',
      fontSize: '12px'
    }
  }
});

globalStyle(`${browserView} .ui-inputgroup`, {
  '@media': {
    '(max-height: 480px)': {
      paddingInline: vars.size.s1
    }
  }
});

globalStyle(`${browserView} .ui-input`, {
  '@media': {
    '(max-height: 480px)': {
      paddingBlock: '4px'
    }
  }
});

globalStyle(`${browserView} .ui-field`, {
  '@media': {
    '(max-height: 480px)': {
      fontSize: '12px'
    }
  }
});

globalStyle(`${browserView} .ui-collapsible-trigger`, {
  '@media': {
    '(max-height: 480px)': {
      paddingBlock: '4px'
    }
  }
});

globalStyle(`${browserView} .ui-button`, {
  '@media': {
    '(max-height: 480px)': {
      height: '24px',
      padding: '4px 8px',
      fontSize: '12px'
    }
  }
});

export const browserLayout = style({
  flex: '1 1 0',
  gap: vars.size.s3,
  minHeight: 0,
  '@media': {
    '(max-height: 480px)': {
      gap: vars.size.s2
    }
  }
});

export const browserPanel = style({
  flex: '1 1 0',
  gap: vars.size.s3,
  minHeight: 0,
  overflow: 'auto',
  '@media': {
    '(max-height: 480px)': {
      gap: vars.size.s2
    }
  }
});

export const browserTabContent = style({
  display: 'flex',
  flex: '1 1 0',
  flexDirection: 'column',
  gap: vars.size.s1,
  minHeight: '6rem',
  overflow: 'auto'
});

export const browserTableViewport = style({
  flex: '1 1 auto',
  minHeight: '6rem',
  overflow: 'auto'
});

export const browserLoadMoreCell = style({
  padding: 0
});

export const browserLoadMoreButton = style({
  width: '100%',
  height: 32,
  justifyContent: 'flex-start',
  borderRadius: 0,
  paddingInline: vars.size.s2
});

export const info = style({
  color: vars.color.n500,
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  overflow: 'hidden'
});
