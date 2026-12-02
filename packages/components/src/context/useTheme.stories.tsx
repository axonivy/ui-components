import preview from '../storybook/preview';
import { Button } from '@/components/common/button/button';
import { ThemeProvider, useTheme } from '@/context/useTheme';
import { capitalize } from '@/utils/string';
import { IvyIcons } from '@axonivy/ui-icons';

const meta = preview.meta({
  title: 'Context/Theme',
  component: ThemeProvider
});

const ThemeSwitch = () => {
  const { theme, setTheme } = useTheme();
  return (
    <Button
      icon={IvyIcons.DarkMode}
      size='large'
      onClick={() => setTheme(theme === 'dark' ? 'light' : theme === 'light' ? 'system' : 'dark')}
    >
      {capitalize(theme)}
    </Button>
  );
};

export const Default = meta.story({
  render: () => (
    <ThemeProvider root={window.document.body}>
      <ThemeSwitch />
    </ThemeProvider>
  )
});
