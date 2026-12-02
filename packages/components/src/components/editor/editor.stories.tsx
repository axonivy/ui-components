import preview from '../../storybook/preview';
import { Flex } from '@/components/common/flex/flex';
import { PanelMessage } from '@/components/common/panelMessage/panelMessage';
import { ResizableGroup, ResizableHandle, ResizablePanel } from '@/components/common/resizeable/resizable';
import { Default as Sidebar } from '@/components/editor/sidebar/sidebar.stories';
import { useState, type ComponentType } from 'react';
import { Default as ToolbarStory } from './toolbar/toolbar.stories';

const meta = preview.meta({
  title: 'Editor'
});

const ToolbarStoryComponent = ToolbarStory.Component as unknown as ComponentType<{ sideBarCollapse: () => void }>;

const EditorStory = () => {
  const [sideBar, setSideBar] = useState(true);
  return (
    <ResizableGroup orientation='horizontal' style={{ minHeight: 200 }}>
      <ResizablePanel defaultSize={75} minSize={50}>
        <Flex direction='column' style={{ height: '100%' }}>
          <ToolbarStoryComponent sideBarCollapse={() => setSideBar(old => !old)} />
          <PanelMessage message='content' />
        </Flex>
      </ResizablePanel>
      {sideBar && (
        <>
          <ResizableHandle />
          <ResizablePanel defaultSize={25} minSize={10}>
            <Sidebar.Component />
          </ResizablePanel>
        </>
      )}
    </ResizableGroup>
  );
};

export const Default = meta.story({
  render: () => <EditorStory />
});
