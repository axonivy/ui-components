import preview from '../../../storybook/preview';
import { Badge } from '@/components/common/badge/badge';
import { Flex } from '@/components/common/flex/flex';
import { IvyIcon } from '@/components/common/icon/icon';
import { IvyIcons } from '@axonivy/ui-icons';

const meta = preview.meta({
  title: 'Common/Badge',
  component: Badge
});

export const Default = meta.story({
  render: () => (
    <Flex direction='column' gap={2} alignItems='center'>
      <Flex direction='row' gap={2} alignItems='center'>
        <Badge>Badge</Badge>
        <Badge variant='primary'>Primary</Badge>
        <Badge variant='secondary'>Secondary</Badge>
        <Badge variant='orange'>Orange</Badge>
        <Badge variant='green'>Green</Badge>
        <Badge variant='blue'>Blue</Badge>
        <Badge variant='red'>Red</Badge>
        <Badge variant='pink'>Pink</Badge>
        <Badge variant='purple'>Purple</Badge>
        <Badge variant='yellow'>Yellow</Badge>
        <Badge variant='outline'>Outline</Badge>
      </Flex>
      <Flex direction='row' gap={2} alignItems='center'>
        <Badge>
          <IvyIcon icon={IvyIcons.Check} />
          Verified
        </Badge>
        <Badge variant='primary' size='s'>
          <IvyIcon icon={IvyIcons.Close} />
          Declined
        </Badge>
        <Badge variant='outline' size='xs'>
          <IvyIcon icon={IvyIcons.Clock} />
          Time
        </Badge>
      </Flex>
      <Flex direction='row' gap={2} alignItems='center'>
        <Badge round>9+</Badge>
        <Badge round size='s' variant='primary'>
          <IvyIcon icon={IvyIcons.Check} />
        </Badge>
        <Badge round size='xs' variant='outline'>
          8
        </Badge>
      </Flex>
    </Flex>
  )
});
