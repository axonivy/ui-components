import preview from '../../../storybook/preview';
import { Button } from '@/components/common/button/button';
import { IvyIcons } from '@axonivy/ui-icons';
import { Popover, PopoverArrow, PopoverClose, PopoverContent, PopoverTrigger } from './popover';

const meta = preview.meta({
  title: 'Common/Popover',
  component: Popover
});

export const Default = meta.story({
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant='outline'>Open popover</Button>
      </PopoverTrigger>
      <PopoverContent collisionPadding={20}>
        helloasdfasdfasdfasdfasdfdsafadsfsadfdsafsahelloasdfasdfasdfas dfasdfdsafadsfsadfdsafsahelloasdfasdfasdfasdfasdfdsafadsfsadfdsaf
        sahelloasdfasdfasdfasdfasdfdsafadsfsadfdsafsahelloasdfasdfasdfasdfasdfdsafadsfsadfdsafsa
        <PopoverArrow />
      </PopoverContent>
    </Popover>
  )
});

export const WithClose = meta.story({
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant='outline'>Open popover</Button>
      </PopoverTrigger>
      <PopoverContent collisionPadding={20}>
        helloasdfasdfasdfasdfasdfdsafadsfsadfdsafsahelloasdfasdfasdfas dfasdfdsafadsfsadfdsafsahelloasdfasdfasdfasdfasdfdsafadsfsadfdsaf
        sahelloasdfasdfasdfasdfasdfdsafadsfsadfdsafsahelloasdfasdfasdfasdfasdfdsafadsfsadfdsafsa
        <PopoverClose asChild>
          <Button size='small' icon={IvyIcons.Close} />
        </PopoverClose>
        <PopoverArrow />
      </PopoverContent>
    </Popover>
  )
});

export const WithContainer = meta.story({
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant='outline'>Open popover</Button>
      </PopoverTrigger>
      <PopoverContent collisionPadding={20} container={document.getElementById('storybook-root')}>
        helloasdfasdfasdfasdfasdfdsafadsfsadfdsafsahelloasdfasdfasdfas dfasdfdsafadsfsadfdsafsahelloasdfasdfasdfasdfasdfdsafadsfsadfdsaf
        sahelloasdfasdfasdfasdfasdfdsafadsfsadfdsafsahelloasdfasdfasdfasdfasdfdsafadsfsadfdsafsa
        <PopoverClose asChild>
          <Button size='small' icon={IvyIcons.Close} />
        </PopoverClose>
        <PopoverArrow />
      </PopoverContent>
    </Popover>
  )
});
