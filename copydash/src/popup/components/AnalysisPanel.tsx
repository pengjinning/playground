/**
 * AnalysisPanel - Main control panel for page analysis
 */

import React from 'react';
import { Card, Button, Space, Progress, Alert, Typography, Divider } from 'antd';
import { 
  ScanOutlined, 
  ReloadOutlined,
  CodeOutlined,
  CheckCircleOutlined,
  LoadingOutlined,
  MenuOutlined,
  PlayCircleOutlined,
  PauseCircleOutlined,
  StopOutlined,
} from '@ant-design/icons';
import type { UseAnalysisReturn } from '../hooks/useAnalysis';
import type { UseMenuReturn } from '../hooks/useMenu';
import type { UseTraversalReturn } from '../hooks/useTraversal';
import ProgressBar from './ProgressBar';
import ExportButton from './ExportButton';

const { Text } = Typography;

// Count total menu items including children
function countTotalMenuItems(items: any[]): number {
  let count = items.length;
  for (const item of items) {
    if (item.children) {
      count += countTotalMenuItems(item.children);
    }
  }
  return count;
}

interface AnalysisPanelProps {
  analysis: UseAnalysisReturn;
  menuState?: UseMenuReturn;
  traversalState?: UseTraversalReturn;
  sessionId?: string;
  onViewCode?: () => void;
}

const AnalysisPanel: React.FC<AnalysisPanelProps> = ({ analysis, menuState, traversalState, sessionId, onViewCode }) => {
  const { 
    status, 
    page, 
    error, 
    progress,
    analyzePage, 
    reset,
  } = analysis;

  const isAnalyzing = status === 'analyzing' || status === 'generating';
  const isDone = status === 'done';
  const hasError = status === 'error';
  
  // Menu state
  const isMenuAnalyzing = menuState?.status === 'analyzing';
  const isMenuDone = menuState?.status === 'done';
  const menuError = menuState?.status === 'error' ? menuState.error : null;
  
  // Traversal state
  const isTraversing = traversalState?.status === 'running';
  const isTraversalPaused = traversalState?.status === 'paused';
  const canStartTraversal = isMenuDone && menuState?.menu && !isTraversing && !isTraversalPaused;

  const getStatusIcon = () => {
    switch (status) {
      case 'analyzing':
      case 'generating':
        return <LoadingOutlined spin />;
      case 'done':
        return <CheckCircleOutlined style={{ color: '#52c41a' }} />;
      default:
        return <ScanOutlined />;
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'analyzing':
        return '正在分析页面...';
      case 'generating':
        return '正在生成代码...';
      case 'done':
        return '分析完成';
      case 'error':
        return '分析失败';
      default:
        return '准备就绪';
    }
  };

  return (
    <Card size="small" bordered={false}>
      <Space direction="vertical" style={{ width: '100%' }} size="middle">
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Space>
            {getStatusIcon()}
            <Text strong>{getStatusText()}</Text>
          </Space>
          {isDone && (
            <Button 
              size="small" 
              icon={<ReloadOutlined />} 
              onClick={reset}
            >
              重新分析
            </Button>
          )}
        </div>

        {/* Progress */}
        {isAnalyzing && (
          <Progress 
            percent={progress} 
            size="small" 
            status="active"
            showInfo={false}
          />
        )}

        {/* Error */}
        {hasError && error && (
          <Alert 
            type="error" 
            message={error}
            showIcon
            closable
            onClose={reset}
          />
        )}

        {/* Analysis Results Summary */}
        {isDone && page && (
          <>
            <Divider style={{ margin: '8px 0' }} />
            <div>
              <Text type="secondary">页面标题：</Text>
              <Text>{page.title || '无标题'}</Text>
            </div>
            <div>
              <Text type="secondary">识别组件：</Text>
              <Text strong style={{ color: '#1890ff' }}>
                {page.components.length} 个
              </Text>
            </div>
            <div>
              <Text type="secondary">布局检测：</Text>
              <Space size="small">
                {page.layout.hasHeader && <Text code>Header</Text>}
                {page.layout.hasSidebar && <Text code>Sidebar</Text>}
                {page.layout.hasFooter && <Text code>Footer</Text>}
              </Space>
            </div>
          </>
        )}

        {/* Action Buttons */}
        {!isDone && !isAnalyzing && (
          <Space direction="vertical" style={{ width: '100%' }}>
            <Button
              type="primary"
              icon={<ScanOutlined />}
              onClick={analyzePage}
              block
            >
              分析当前页面
            </Button>
            {menuState && (
              <Button
                icon={<MenuOutlined />}
                onClick={menuState.analyzeMenu}
                loading={isMenuAnalyzing}
                block
              >
                分析菜单结构
              </Button>
            )}
          </Space>
        )}

        {/* Menu Error */}
        {menuError && (
          <Alert 
            type="warning" 
            message={menuError}
            showIcon
            closable
            onClose={menuState?.reset}
          />
        )}

        {/* Menu Results */}
        {isMenuDone && menuState?.menu && (
          <div>
            <Text type="secondary">菜单项：</Text>
            <Text strong style={{ color: '#52c41a' }}>
              {menuState.menu.items.length} 个顶级菜单，共 {countTotalMenuItems(menuState.menu.items)} 项
            </Text>
          </div>
        )}

        {/* Traversal Controls */}
        {traversalState && isMenuDone && menuState?.menu && (
          <>
            <Divider style={{ margin: '8px 0' }} />
            <Text strong>自动遍历</Text>
            <Space direction="vertical" style={{ width: '100%' }}>
              {/* Traversal Progress */}
              {traversalState.progress && (isTraversing || isTraversalPaused) && (
                <ProgressBar progress={traversalState.progress} showDetails />
              )}
              
              {/* Traversal Buttons */}
              <Space style={{ width: '100%' }}>
                {canStartTraversal && (
                  <Button
                    type="primary"
                    icon={<PlayCircleOutlined />}
                    onClick={() => traversalState.startTraversal(menuState.menu!)}
                    style={{ flex: 1 }}
                  >
                    开始遍历
                  </Button>
                )}
                
                {isTraversing && (
                  <Button
                    icon={<PauseCircleOutlined />}
                    onClick={traversalState.pauseTraversal}
                    style={{ flex: 1 }}
                  >
                    暂停
                  </Button>
                )}
                
                {isTraversalPaused && (
                  <Button
                    type="primary"
                    icon={<PlayCircleOutlined />}
                    onClick={traversalState.resumeTraversal}
                    style={{ flex: 1 }}
                  >
                    继续
                  </Button>
                )}
                
                {(isTraversing || isTraversalPaused) && (
                  <Button
                    danger
                    icon={<StopOutlined />}
                    onClick={traversalState.stopTraversal}
                  >
                    停止
                  </Button>
                )}
              </Space>
              
              {/* Traversal Results */}
              {traversalState.analyzedPages.length > 0 && (
                <div>
                  <Text type="secondary">已分析页面：</Text>
                  <Text strong style={{ color: '#1890ff' }}>
                    {traversalState.analyzedPages.length} 个
                  </Text>
                </div>
              )}
              
              {/* Traversal Error */}
              {traversalState.status === 'error' && traversalState.error && (
                <Alert 
                  type="error" 
                  message={traversalState.error}
                  showIcon
                />
              )}
            </Space>
          </>
        )}

        {isDone && (
          <Space direction="vertical" style={{ width: '100%' }}>
            <Button
              type="primary"
              icon={<CodeOutlined />}
              onClick={onViewCode}
              block
            >
              查看生成代码
            </Button>
            {menuState && !isMenuDone && (
              <Button
                icon={<MenuOutlined />}
                onClick={menuState.analyzeMenu}
                loading={isMenuAnalyzing}
                block
              >
                分析菜单结构
              </Button>
            )}
          </Space>
        )}

        {/* Export Button - Only show when traversal is completed or single page analysis is done */}
        {(() => {
          const isTraversalCompleted = traversalState?.status === 'completed';
          const hasTraversedPages = traversalState?.analyzedPages && traversalState.analyzedPages.length > 0;
          const canExport = isTraversalCompleted || (isDone && !isMenuDone);
          
          if (!canExport && !hasTraversedPages) return null;
          
          return (
            <>
              <Divider style={{ margin: '8px 0' }} />
              {isTraversing || isTraversalPaused ? (
                <Alert
                  type="info"
                  message="请等待遍历完成后再导出项目"
                  showIcon
                  style={{ marginBottom: 8 }}
                />
              ) : null}
              <ExportButton
                pages={hasTraversedPages
                  ? traversalState!.analyzedPages 
                  : (page ? [page] : [])}
                menu={menuState?.menu || undefined}
                sessionId={sessionId || 'default-session'}
                disabled={isTraversing || isTraversalPaused || (!isTraversalCompleted && !(isDone && !isMenuDone))}
              />
            </>
          );
        })()}
      </Space>
    </Card>
  );
};

export default AnalysisPanel;
