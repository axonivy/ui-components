import preview from '../../../storybook/preview';
import { expect, screen, waitFor } from 'storybook/test';
import { Button } from '@/components/common/button/button';
import { IvyIcon } from '@/components/common/icon/icon';
import { IvyIcons } from '@axonivy/ui-icons';
import type { ComponentProps } from 'react';
import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger
} from './dropdownmenu';

const meta = preview.meta({
  title: 'Common/DropdownMenu',
  component: DropdownMenu
});

export const Default = meta.story({
  render: props => {
    const [showStatusBar, setShowStatusBar] = useState<Checked>(true);
    const [position, setPosition] = useState('bottom');
    return (
      <DropdownMenu {...props}>
        <DropdownMenuTrigger asChild>
          <Button variant='outline'>Open</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>
            <IvyIcon icon={IvyIcons.User} />
            My Account
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem disabled>
              <IvyIcon icon={IvyIcons.User} />
              <span>Profile</span>
              <DropdownMenuShortcut>⇧+⌘+P</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <IvyIcon icon={IvyIcons.Settings} />
              <span>Settings</span>
              <DropdownMenuShortcut>⌘+S</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem>
              <IvyIcon icon={IvyIcons.Users} />
              <span>Team</span>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <IvyIcon icon={IvyIcons.User} />
                <span>Invite users</span>
                <DropdownMenuShortcut>⇧+⌘+U</DropdownMenuShortcut>
              </DropdownMenuSubTrigger>
              <DropdownMenuPortal>
                <DropdownMenuSubContent>
                  <DropdownMenuItem>
                    <IvyIcon icon={IvyIcons.Send} />
                    <span>Email</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <IvyIcon icon={IvyIcons.Receive} />
                    <span>Message</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <IvyIcon icon={IvyIcons.Plus} />
                    <span>More...</span>
                  </DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuPortal>
            </DropdownMenuSub>
            <DropdownMenuItem>
              <IvyIcon icon={IvyIcons.Plus} />
              <span>New Team</span>
              <DropdownMenuShortcut>⌘+T</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <IvyIcon icon={IvyIcons.User} />
                <span>More tools</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuPortal>
                <DropdownMenuSubContent></DropdownMenuSubContent>
              </DropdownMenuPortal>
            </DropdownMenuSub>
          </DropdownMenuGroup>

          <DropdownMenuSeparator />
          <DropdownMenuCheckboxItem checked={showStatusBar} onCheckedChange={setShowStatusBar}>
            Enable
          </DropdownMenuCheckboxItem>
          <DropdownMenuSeparator />
          <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
            <DropdownMenuRadioItem value='top'>Top</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value='bottom'>Bottom</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value='right'>Right</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <span>Log out</span>
            <DropdownMenuShortcut>⇧+⌘+Q</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }
});

type Checked = ComponentProps<typeof DropdownMenuCheckboxItem>['checked'];

export const Checkboxes = meta.story({
  render: props => {
    const [showStatusBar, setShowStatusBar] = useState<Checked>(true);
    const [showActivityBar, setShowActivityBar] = useState<Checked>(false);
    const [showPanel, setShowPanel] = useState<Checked>(false);
    return (
      <DropdownMenu {...props}>
        <DropdownMenuTrigger asChild>
          <Button variant='outline'>Open</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className='w-56'>
          <DropdownMenuLabel>Appearance</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuCheckboxItem checked={showStatusBar} onCheckedChange={setShowStatusBar}>
            Status Bar
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem checked={showActivityBar} onCheckedChange={setShowActivityBar} disabled>
            Activity Bar
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem checked={showPanel} onCheckedChange={setShowPanel}>
            Panel
          </DropdownMenuCheckboxItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }
});

export const RadioGroup = meta.story({
  render: props => {
    const [position, setPosition] = useState('bottom');
    return (
      <DropdownMenu {...props}>
        <DropdownMenuTrigger asChild>
          <Button variant='outline'>Open</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className='w-56'>
          <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
            <DropdownMenuRadioItem value='top'>Top</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value='bottom'>Bottom</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value='right'>Right</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }
});

Checkboxes.test('checkbox selection persists when reopened', async ({ canvas, userEvent }) => {
  const trigger = canvas.getByRole('button', { name: 'Open' });
  await userEvent.click(trigger);
  await waitFor(async () => expect(trigger).toHaveAttribute('aria-expanded', 'true'));
  await expect(screen.getByRole('menuitemcheckbox', { name: 'Activity Bar' })).toHaveAttribute('aria-disabled', 'true');
  await expect(screen.getByRole('menuitemcheckbox', { name: 'Status Bar' })).toBeChecked();
  await userEvent.click(screen.getByRole('menuitemcheckbox', { name: 'Status Bar' }));
  await expect(canvas.getByRole('button', { name: 'Open' })).toHaveAttribute('aria-expanded', 'false');
  await userEvent.click(trigger);
  await waitFor(async () => expect(trigger).toHaveAttribute('aria-expanded', 'true'));
  await expect(screen.getByRole('menuitemcheckbox', { name: 'Status Bar' })).not.toBeChecked();
  await userEvent.keyboard('{Escape}');
});
