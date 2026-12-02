import { ReadonlyProvider } from '@/context/useReadonly';
import { act, type ComponentType, type ReactNode, useLayoutEffect } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach } from 'vitest';

const roots = new Map<Root, HTMLElement>();

// These tests inspect committed hook results, not the DOM.
afterEach(() => {
  for (const [root, container] of roots) {
    act(() => root.unmount());
    container.remove();
  }
  roots.clear();
});

export function renderHook<T>(useHook: () => T, { wrapper: Wrapper }: { wrapper?: ComponentType<{ children: ReactNode }> } = {}) {
  let current: { value: T } | undefined;
  function Probe() {
    const value = useHook();
    useLayoutEffect(() => {
      current = { value };
    });
    return null;
  }

  const container = document.createElement('div');
  document.body.append(container);
  const root = createRoot(container);
  roots.set(root, container);
  const rerender = () =>
    act(() =>
      root.render(
        Wrapper ? (
          <Wrapper>
            <Probe />
          </Wrapper>
        ) : (
          <Probe />
        )
      )
    );
  rerender();
  return {
    rerender,
    result: {
      get current() {
        if (!current) throw new Error('Hook did not commit');
        return current.value;
      }
    }
  };
}

export function customRenderHook<T>(useHook: () => T, { wrapperProps }: { wrapperProps?: { readonly: boolean } } = {}) {
  return renderHook(useHook, {
    wrapper: ({ children }) => <ReadonlyProvider readonly={wrapperProps?.readonly ?? false}>{children}</ReadonlyProvider>
  });
}
