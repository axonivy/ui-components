import preview from '../../../storybook/preview';
import { expect } from 'storybook/test';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/common/dropdownmenu/dropdownmenu';
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from './breadcrumb';

const meta = preview.meta({
  title: 'Common/Breadcrumb',
  component: Breadcrumb
});

export const Default = meta.story({
  render: props => (
    <Breadcrumb {...props}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <a href='/'>Home</a>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <BreadcrumbEllipsis tabIndex={0} />
            </DropdownMenuTrigger>
            <DropdownMenuContent align='start'>
              <DropdownMenuItem>Documentation</DropdownMenuItem>
              <DropdownMenuItem>Themes</DropdownMenuItem>
              <DropdownMenuItem>GitHub</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <a href='/docs/components'>Components</a>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
});

Default.test('navigation and current page', async ({ canvas }) => {
  await expect(canvas.getByRole('navigation', { name: 'breadcrumb' })).toBeVisible();
  await expect(canvas.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
  await expect(canvas.getByRole('link', { name: 'Components' })).toHaveAttribute('href', '/docs/components');
  const currentPage = canvas.getByRole('link', { name: 'Breadcrumb' });
  await expect(currentPage).toHaveAttribute('aria-current', 'page');
  await expect(currentPage).toHaveAttribute('aria-disabled', 'true');
});
