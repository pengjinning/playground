import { useState, useMemo, useEffect } from 'react';
import { Layout, Typography, Tabs, Space, Spin } from 'antd';
import { 
  ScanOutlined, 
  CodeOutlined, 
  UnorderedListOutlined,
  MenuOutlined,
} from '@ant-design/icons';
import { useAnalysis } from './hooks/useAnalysis';
import { useMenu } from './hooks/useMenu';
import { useTraversal } from './hooks/useTraversal';
import { AnalysisPanel, ComponentList, CodePreview, MenuTree, ErrorBoundary } from './components';
import { generateId } from '@core/utils/dom-utils';
import { saveActiveTab, loadActiveTab } from './utils/state-storage';

const { Header, Content } = Layout;
const { Title, Text } = Typography;

function App() {
  const analysis = useAnalysis();
  const menuState = useMenu();
  const traversalState = useTraversal();
  const [activeTab, setActiveTab] = useState('analysis');
  const [tabLoaded, setTabLoaded] = useState(false);
  
  // Generate a session ID for this instance
  const sessionId = useMemo(() => generateId(), []);
  
  const { page, generatedCodes, selectedComponent, selectComponent, status, isLoading: analysisLoading } = analysis;
  const { isLoading: menuLoading, menu } = menuState;
  const { isLoading: traversalLoading } = traversalState;
  
  const isLoading = analysisLoading || menuLoading || traversalLoading || !tabLoaded;
  const isDone = status === 'done';

  // Count total menu items including children
  const countMenuItems = (items: any[]): number => {
    let count = items.length;
    for (const item of items) {
      if (item.children) {
        count += countMenuItems(item.children);
      }
    }
    return count;
  };
  const totalMenuItems = menu ? countMenuItems(menu.items) : 0;

  // Load active tab on mount
  useEffect(() => {
    loadActiveTab().then(savedTab => {
      if (savedTab) {
        setActiveTab(savedTab);
      }
      setTabLoaded(true);
    });
  }, []);

  // Save active tab when changed
  const handleTabChange = (key: string) => {
    setActiveTab(key);
    saveActiveTab(key);
  };

  // Handle view code button click
  const handleViewCode = () => {
    setActiveTab('code');
    saveActiveTab('code');
  };

  const tabItems = [
    {
      key: 'analysis',
      label: (
        <Space>
          <ScanOutlined />
          分析
        </Space>
      ),
      children: (
        <AnalysisPanel 
          analysis={analysis} 
          menuState={menuState} 
          traversalState={traversalState} 
          sessionId={sessionId}
          onViewCode={handleViewCode}
        />
      ),
    },
    {
      key: 'menu',
      label: (
        <Space>
          <MenuOutlined />
          菜单 {menu && `(${totalMenuItems})`}
        </Space>
      ),
      children: (
        <MenuTree 
          menu={menuState.menu} 
          onSelect={menuState.selectItem}
          selectedKeys={menuState.selectedItem ? [menuState.selectedItem.id] : []}
        />
      ),
      disabled: menuState.status !== 'done',
    },
    {
      key: 'components',
      label: (
        <Space>
          <UnorderedListOutlined />
          组件 {page && `(${page.components.length})`}
        </Space>
      ),
      children: page ? (
        <ComponentList
          components={page.components}
          selectedComponent={selectedComponent}
          onSelect={selectComponent}
        />
      ) : (
        <div style={{ padding: 16, textAlign: 'center' }}>
          <Text type="secondary">请先分析页面</Text>
        </div>
      ),
      disabled: !isDone,
    },
    {
      key: 'code',
      label: (
        <Space>
          <CodeOutlined />
          代码 {generatedCodes.length > 0 && `(${generatedCodes.length})`}
        </Space>
      ),
      children: (
        <CodePreview codes={generatedCodes} />
      ),
      disabled: !isDone || generatedCodes.length === 0,
    },
  ];

  return (
    <ErrorBoundary>
      <Layout style={{ width: 420, minHeight: 500, maxHeight: 600 }}>
        <Header 
          style={{ 
            background: '#fff', 
            padding: '0 16px', 
            height: 48,
            lineHeight: '48px',
            borderBottom: '1px solid #f0f0f0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Title level={5} style={{ margin: 0 }}>
            🔧 Admin Clone
          </Title>
          <Text type="secondary" style={{ fontSize: 12 }}>
            v0.1.0
          </Text>
        </Header>
        
        <Content style={{ overflow: 'auto' }}>
          {isLoading ? (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 200 }}>
              <Spin tip="加载中..." />
            </div>
          ) : (
            <Tabs
              activeKey={activeTab}
              onChange={handleTabChange}
              items={tabItems}
              size="small"
              style={{ padding: '0 8px' }}
              tabBarStyle={{ marginBottom: 8 }}
            />
          )}
        </Content>
      </Layout>
    </ErrorBoundary>
  );
}

export default App;
