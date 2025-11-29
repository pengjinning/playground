import { useState, useMemo, useEffect } from 'react';
import { Layout, Typography, Tabs, Space, Spin } from 'antd';
import { 
  ScanOutlined, 
  CodeOutlined, 
  FileTextOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import { useAnalysis } from './hooks/useAnalysis';
import { useMenu } from './hooks/useMenu';
import { useTraversal } from './hooks/useTraversal';
import { AnalysisPanel, CodePreview, PagesPanel, SettingsPanel, ErrorBoundary } from './components';
import { generateId } from '@core/utils/dom-utils';
import { saveActiveTab, loadActiveTab } from './utils/state-storage';
import { generateFullPageCode } from '@core/generators/component-generator';
import { I18nProvider, useI18n } from './i18n';
import type { GeneratedCode } from '@core/types/project';

const { Header, Content } = Layout;
const { Title, Text } = Typography;

function AppContent() {
  const { t } = useI18n();
  const analysis = useAnalysis();
  const menuState = useMenu();
  const traversalState = useTraversal();
  const [activeTab, setActiveTab] = useState('analysis');
  const [tabLoaded, setTabLoaded] = useState(false);
  
  // Generate a session ID for this instance
  const sessionId = useMemo(() => generateId(), []);
  
  const { page, generatedCodes, isLoading: analysisLoading } = analysis;
  const { isLoading: menuLoading } = menuState;
  const { isLoading: traversalLoading, analyzedPages } = traversalState;
  
  const isLoading = analysisLoading || menuLoading || traversalLoading || !tabLoaded;

  // Generate codes for all analyzed pages (from traversal)
  // useMemo to avoid regenerating on every render
  const allGeneratedCodes = useMemo<GeneratedCode[]>(() => {
    // If we have traversed pages, generate codes for all of them
    if (analyzedPages && analyzedPages.length > 0) {
      const codes: GeneratedCode[] = [];
      for (const p of analyzedPages) {
        const pageCodes = generateFullPageCode(p);
        codes.push(...pageCodes);
      }
      return codes;
    }
    // Otherwise use single page analysis codes
    return generatedCodes;
  }, [analyzedPages, generatedCodes]);

  // Calculate pages count for tab label
  const pagesCount = analyzedPages.length > 0 ? analyzedPages.length : (page ? 1 : 0);
  const hasPages = menuState.status === 'done' || analyzedPages.length > 0;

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
          {t.tabAnalysis}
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
      key: 'pages',
      label: (
        <Space>
          <FileTextOutlined />
          {t.tabPages} {pagesCount > 0 && `(${pagesCount})`}
        </Space>
      ),
      children: (
        <PagesPanel 
          traversalState={traversalState}
          menuState={menuState}
        />
      ),
      disabled: !hasPages,
    },
    {
      key: 'code',
      label: (
        <Space>
          <CodeOutlined />
          {t.tabCode} {allGeneratedCodes.length > 0 && `(${allGeneratedCodes.length})`}
        </Space>
      ),
      children: (
        <CodePreview codes={allGeneratedCodes} />
      ),
      disabled: allGeneratedCodes.length === 0,
    },
    {
      key: 'settings',
      label: (
        <Space>
          <SettingOutlined />
          {t.tabSettings}
        </Space>
      ),
      children: (
        <SettingsPanel />
      ),
    },
  ];

  return (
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
          🔧 {t.appName}
        </Title>
        <Text type="secondary" style={{ fontSize: 12 }}>
          v0.1.0
        </Text>
      </Header>
      
      <Content style={{ overflow: 'auto' }}>
        {isLoading ? (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 200 }}>
            <Spin tip={t.loading} />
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
  );
}

function App() {
  return (
    <ErrorBoundary>
      <I18nProvider>
        <AppContent />
      </I18nProvider>
    </ErrorBoundary>
  );
}

export default App;
