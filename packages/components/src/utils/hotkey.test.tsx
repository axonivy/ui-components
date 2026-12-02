import { hotkeyText, isMac, isWindows } from '@/utils/hotkey';

const stubUserAgent = (userAgent: string) => vi.stubGlobal('window', { navigator: { userAgent } });

beforeEach(() => {
  stubUserAgent('');
});
afterEach(() => {
  vi.unstubAllGlobals();
});

test('hotkeyText', () => {
  expect(hotkeyText('a')).toEqual('a');
  expect(hotkeyText('ctrl+a')).toEqual('ctrl+a');
  expect(hotkeyText('shift+a')).toEqual('⇧+a');
  expect(hotkeyText('alt+a')).toEqual('ALT+a');
  expect(hotkeyText('options+a')).toEqual('options+a');
  expect(hotkeyText('mod+a')).toEqual('CTRL+a');

  stubUserAgent('Mac');
  expect(hotkeyText('mod+a')).toEqual('⌘+a');
  expect(hotkeyText('mod+shift+a')).toEqual('⌘+⇧+a');
  expect(hotkeyText('mod+alt+a')).toEqual('⌘+⌥+a');
});

test('isMac', () => {
  expect(isMac()).toEqual(false);
  stubUserAgent('Mac');
  expect(isMac()).toEqual(true);
});

test('isWindows', () => {
  expect(isWindows()).toEqual(false);
  stubUserAgent('Windows');
  expect(isWindows()).toEqual(true);
});
