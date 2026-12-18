import preview from '../storybook/preview';
import { expect } from 'storybook/test';
import { Button } from '@/components/common/button/button';
import { Flex } from '@/components/common/flex/flex';
import { hotkeyText, isMac } from '@/utils/hotkey';
import { useState } from 'react';
import { HotkeysProvider, useHotkeys, useHotkeysContext } from 'react-hotkeys-hook';
import { redoHotkey, undoHotkey, useHotkeyLocalScopes, useRedoHotkey, useUndoHotkey } from './hotkey';

const meta = preview.meta({
  title: 'Hooks/Hotkey'
});

export const Default = meta.story({
  render: () => {
    const [count, setCount] = useState(0);
    useHotkeys('mod+alt+n', () => setCount(prevCount => prevCount + 1));
    const hotkey = hotkeyText('mod+alt+n');

    return (
      <span>
        Pressed the <b>{hotkey}</b> key {count} times.
      </span>
    );
  }
});

export const UndoRedo = meta.story({
  render: () => {
    const [undoCount, setUndoCount] = useState(0);
    const [redoCount, setRedoCount] = useState(0);
    useUndoHotkey(() => setUndoCount(prevCount => prevCount + 1));
    useRedoHotkey(() => setRedoCount(prevCount => prevCount + 1));
    const undoHotkeyLabel = hotkeyText(undoHotkey());
    const redoHotkeyLabel = hotkeyText(redoHotkey());

    return (
      <>
        <span>
          Pressed the <b>{undoHotkeyLabel}</b> key {undoCount} times.
        </span>
        <br />
        <span>
          Pressed the <b>{redoHotkeyLabel}</b> key {redoCount} times.
        </span>
      </>
    );
  }
});

export const Scoped = meta.story({
  render: () => {
    const [count, setCount] = useState(0);
    const ref = useHotkeys<HTMLDivElement>('c', () => setCount(prevCount => prevCount + 1));
    return (
      <div ref={ref} tabIndex={-1} style={{ border: '2px solid #9e768f' }}>
        <h1>Scoped Hotkeys</h1>
        <p>Focus me, and press c to increment the count</p>
        <p>Count: {count}</p>
      </div>
    );
  }
});

export const Global = meta.story({
  render: () => {
    const [count, setCount] = useState(0);
    useHotkeys('q', () => setCount(prevCount => prevCount + 1));
    useHotkeys('w', () => setCount(prevCount => prevCount - 1));
    return (
      <>
        <h1>Global Hotkeys</h1>
        <p>
          Press <b>q</b> to increment the count, and <b>w</b> to decrement it.
        </p>
        <p>Count: {count}</p>
      </>
    );
  }
});

export const WithScopes = meta.story({
  render: () => {
    return (
      <HotkeysProvider initiallyActiveScopes={['global', 'multiply']}>
        <Comp />
      </HotkeysProvider>
    );
  }
});

const Comp = () => {
  const [count, setCount] = useState(1);

  const { activeScopes, enableScope, disableScope } = useHotkeysContext();
  const { activateLocalScopes, restoreLocalScopes, restorableScopes } = useHotkeyLocalScopes(['count']);
  useHotkeys('q', () => setCount(prevCount => prevCount + 1), { scopes: ['count'] });
  useHotkeys('w', () => setCount(prevCount => prevCount - 1), { scopes: ['count'] });
  useHotkeys('e', () => setCount(prevCount => prevCount * 2), { scopes: ['multiply'] });
  useHotkeys('s', () => setCount(prevCount => prevCount + 5), { scopes: ['something'] });
  return (
    <>
      <h1>Hotkeys with Scopes</h1>
      <p>
        Press <b>q</b> to increment the count, and <b>w</b> to decrement it. (w/q = scope: &apos;count&apos;)
      </p>
      <p>
        Press <b>e</b> to multiply the count x2. (e = scope: &apos;multiply&apos;)
      </p>
      <p>
        Press <b>s</b> to increment the count by 5. (s = scope: &apos;something&apos;)
      </p>
      <p>Count: {count}</p>
      <Flex direction='column' gap={2}>
        {activeScopes.includes('count') && (
          <Button variant='outline' onClick={restoreLocalScopes}>
            restore local scope
          </Button>
        )}
        {!activeScopes.includes('count') && (
          <Button variant='outline' onClick={activateLocalScopes}>
            activate count scope
          </Button>
        )}

        {!activeScopes.includes('something') && (
          <Button variant='outline' onClick={() => enableScope('something')}>
            enable something scope
          </Button>
        )}
        {activeScopes.includes('something') && (
          <Button variant='outline' onClick={() => disableScope('something')}>
            disable something scope
          </Button>
        )}
      </Flex>
      <p>
        Active Scopes: <b title='active-scopes'>{activeScopes.join(' | ')}</b>
      </p>
      <p>
        Restorable Scopes: <b title='restorable-scopes'>{restorableScopes.join(' | ')}</b>
      </p>
    </>
  );
};

Default.test('hotkey', async ({ canvas, userEvent }) => {
  const text = canvas.getByText(/Pressed the/);
  await expect(text).toHaveTextContent('0 times');

  const modifier = isMac() ? 'Meta' : 'Control';
  await userEvent.keyboard(`{${modifier}>}{Alt>}n{/Alt}{/${modifier}}`);
  await expect(text).toHaveTextContent('1 times');
});

Global.test('global', async ({ canvas, userEvent }) => {
  const text = canvas.getByText(/Count:/);
  await expect(text).toHaveTextContent('0');
  await userEvent.keyboard('q');
  await expect(text).toHaveTextContent('1');
  await userEvent.keyboard('w');
  await expect(text).toHaveTextContent('0');
  await userEvent.keyboard('w');
  await expect(text).toHaveTextContent('-1');
});

Scoped.test('scoped', async ({ canvas, userEvent }) => {
  const text = canvas.getByText(/Count:/);
  await expect(text).toHaveTextContent('0');
  await userEvent.keyboard('c');
  await expect(text).toHaveTextContent('0');
  await userEvent.click(text);
  await userEvent.keyboard('c');
  await expect(text).toHaveTextContent('1');
});

WithScopes.test('withScopes simple', async ({ canvas, userEvent }) => {
  const text = canvas.getByText(/Count:/);
  const activeScopes = canvas.getByTitle('active-scopes');

  await expect(text).toHaveTextContent('1');
  await expect(activeScopes).toHaveTextContent('global | multiply');
  await userEvent.keyboard('q');
  await expect(text).toHaveTextContent('1');
  await userEvent.keyboard('w');
  await expect(text).toHaveTextContent('1');
  await userEvent.keyboard('e');
  await expect(text).toHaveTextContent('2');
  await userEvent.click(canvas.getByRole('button', { name: 'activate count scope' }));
  await expect(activeScopes).toHaveTextContent('count');
  await userEvent.keyboard('e');
  await expect(text).toHaveTextContent('2');
  await userEvent.keyboard('q');
  await expect(text).toHaveTextContent('3');
  await userEvent.keyboard('w');
  await expect(text).toHaveTextContent('2');

  await userEvent.click(canvas.getByRole('button', { name: 'restore local scope' }));
  await expect(activeScopes).toHaveTextContent('global | multiply');
  await userEvent.keyboard('q');
  await expect(text).toHaveTextContent('2');
  await userEvent.keyboard('w');
  await expect(text).toHaveTextContent('2');
  await userEvent.keyboard('e');
  await expect(text).toHaveTextContent('4');
});

WithScopes.test('withScopes add scopes', async ({ canvas, userEvent }) => {
  const activeScopes = canvas.getByTitle('active-scopes');
  const restorableScopes = canvas.getByTitle('restorable-scopes');

  await expect(activeScopes).toHaveTextContent('global | multiply');
  await expect(restorableScopes).toHaveTextContent('global | multiply');
  await userEvent.click(canvas.getByRole('button', { name: 'enable something scope' }));
  await expect(activeScopes).toHaveTextContent('global | multiply | something');
  await expect(restorableScopes).toHaveTextContent('global | multiply');

  await userEvent.click(canvas.getByRole('button', { name: 'activate count scope' }));
  await expect(activeScopes).toHaveTextContent('count');
  await expect(restorableScopes).toHaveTextContent('global | multiply | something');

  await userEvent.click(canvas.getByRole('button', { name: 'restore local scope' }));
  await expect(activeScopes).toHaveTextContent('global | multiply | something');
  await expect(restorableScopes).toHaveTextContent('global | multiply | something');

  await userEvent.click(canvas.getByRole('button', { name: 'disable something scope' }));
  await expect(activeScopes).toHaveTextContent('global | multiply');
  await expect(restorableScopes).toHaveTextContent('global | multiply | something');

  await userEvent.click(canvas.getByRole('button', { name: 'activate count scope' }));
  await expect(activeScopes).toHaveTextContent('count');
  await expect(restorableScopes).toHaveTextContent('global | multiply');

  await userEvent.click(canvas.getByRole('button', { name: 'enable something scope' }));
  await expect(activeScopes).toHaveTextContent('count | something');
  await expect(restorableScopes).toHaveTextContent('global | multiply');

  await userEvent.click(canvas.getByRole('button', { name: 'restore local scope' }));
  await expect(activeScopes).toHaveTextContent('global | multiply');
  await expect(restorableScopes).toHaveTextContent('global | multiply');
});
