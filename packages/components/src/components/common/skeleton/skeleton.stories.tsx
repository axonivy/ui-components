import preview from '../../../storybook/preview';
import { Flex } from '../flex/flex';
import { Skeleton } from './skeleton';

const meta = preview.meta({
  title: 'Common/Skeleton',
  component: Skeleton
});

export const Default = meta.story({
  render: props => (
    <Flex direction='column' gap={3}>
      <Skeleton {...props} style={{ height: 125, width: 250, borderRadius: 10 }} />
      <Flex direction='column' gap={2}>
        <Skeleton style={{ height: '1rem', width: 250 }} />
        <Skeleton style={{ height: '1rem', width: 200 }} />
      </Flex>
    </Flex>
  )
});
