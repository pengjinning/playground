/**
 * SessionDetail - Display detailed information about a session
 */

import React from 'react';
import { Card, Descriptions, Typography, Space, Tag, Button, Divider, List } from 'antd';
import {
  ClockCircleOutlined,
  FileOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  ExportOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import type { AnalysisSession } from '@core/types/session';
import type { Page } from '@core/types/analysis';

const { Text, Title } = Typography;

interface SessionDetailProps {
  session: AnalysisSession;
  pages?: Page[];
  onExport?: () => void;
  onReanalyze?: () => void;
  onClose?: () => void;
}

/**
 * Format timestamp to full date time
 */
function formatDateTime(timestamp: number): string {
  return new Date(timestamp).toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Format duration in milliseconds to readable string
 */
function formatDuration(ms: number): string {
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  
  if (hours > 0) {
    return `${hours} 小时 ${minutes % 60} 分钟`;
  }
  if (minutes > 0) {
    return `${minutes} 分钟 ${seconds % 60} 秒`;
  }
  return `${seconds} 秒`;
}

/**
 * Get status info
 */
function getStatusInfo(status: AnalysisSession['status']): { color: string; text: string; icon: React.ReactNode } {
  switch (status) {
    case 'analyzing':
    case 'traversing':
      return { color: 'processing', text: '进行中', icon: <ClockCircleOutlined /> };
    case 'completed':
      return { color: 'success', text: '已完成', icon: <CheckCircleOutlined /> };
    case 'paused':
      return { color: 'warning', text: '已暂停', icon: <ClockCircleOutlined /> };
    case 'failed':
      return { color: 'error', text: '失败', icon: <ExclamationCircleOutlined /> };
    case 'exporting':
      return { color: 'processing', text: '导出中', icon: <ClockCircleOutlined /> };
    default:
      return { color: 'default', text: '空闲', icon: null };
  }
}

const SessionDetail: React.FC<SessionDetailProps> = ({
  session,
  pages = [],
  onExport,
  onReanalyze,
  onClose,
}) => {
  const statusInfo = getStatusInfo(session.status);
  const duration = session.completedAt 
    ? session.completedAt - session.createdAt
    : Date.now() - session.createdAt;

  return (
    <Card 
      size="small" 
      bordered={false}
      title={
        <Space>
          <Title level={5} style={{ margin: 0 }}>{session.name}</Title>
          <Tag color={statusInfo.color} icon={statusInfo.icon}>
            {statusInfo.text}
          </Tag>
        </Space>
      }
      extra={onClose && (
        <Button type="text" size="small" onClick={onClose}>
          关闭
        </Button>
      )}
    >
      <Space direction="vertical" style={{ width: '100%' }} size="middle">
        {/* Basic Info */}
        <Descriptions size="small" column={1}>
          <Descriptions.Item label="来源网站">
            <Text copyable style={{ fontSize: 12 }}>
              {session.rootUrl || '未知'}
            </Text>
          </Descriptions.Item>
          <Descriptions.Item label="创建时间">
            {formatDateTime(session.createdAt)}
          </Descriptions.Item>
          {session.completedAt && (
            <Descriptions.Item label="完成时间">
              {formatDateTime(session.completedAt)}
            </Descriptions.Item>
          )}
          <Descriptions.Item label="耗时">
            {formatDuration(duration)}
          </Descriptions.Item>
        </Descriptions>

        <Divider style={{ margin: '8px 0' }} />

        {/* Statistics */}
        <Space size="large">
          <div style={{ textAlign: 'center' }}>
            <div>
              <Text strong style={{ fontSize: 24, color: '#1890ff' }}>
                {session.analyzedPages}
              </Text>
            </div>
            <Text type="secondary" style={{ fontSize: 12 }}>已分析</Text>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div>
              <Text strong style={{ fontSize: 24, color: '#52c41a' }}>
                {session.totalPages}
              </Text>
            </div>
            <Text type="secondary" style={{ fontSize: 12 }}>总页面</Text>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div>
              <Text strong style={{ fontSize: 24, color: session.failedPages > 0 ? '#ff4d4f' : '#722ed1' }}>
                {session.failedPages}
              </Text>
            </div>
            <Text type="secondary" style={{ fontSize: 12 }}>失败</Text>
          </div>
        </Space>

        <Divider style={{ margin: '8px 0' }} />

        {/* Analyzed Pages */}
        {pages.length > 0 && (
          <>
            <Text strong>已分析页面</Text>
            <List
              size="small"
              dataSource={pages.slice(0, 5)}
              renderItem={(page) => (
                <List.Item style={{ padding: '4px 0' }}>
                  <Space>
                    <FileOutlined />
                    <Text ellipsis style={{ maxWidth: 200 }}>
                      {page.title || page.path || '未命名页面'}
                    </Text>
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      {page.components.length} 个组件
                    </Text>
                  </Space>
                </List.Item>
              )}
              footer={pages.length > 5 && (
                <Text type="secondary" style={{ fontSize: 12 }}>
                  ...还有 {pages.length - 5} 个页面
                </Text>
              )}
            />
          </>
        )}

        {/* Actions */}
        <Space style={{ width: '100%' }}>
          {onExport && session.status === 'completed' && (
            <Button
              type="primary"
              icon={<ExportOutlined />}
              onClick={onExport}
              style={{ flex: 1 }}
            >
              导出项目
            </Button>
          )}
          {onReanalyze && (
            <Button
              icon={<ReloadOutlined />}
              onClick={onReanalyze}
              style={{ flex: 1 }}
            >
              重新分析
            </Button>
          )}
        </Space>

        {/* Error Message */}
        {session.status === 'failed' && session.traversalState?.failedMenuItems && session.traversalState.failedMenuItems.length > 0 && (
          <Card size="small" style={{ background: '#fff2f0' }}>
            <Space>
              <ExclamationCircleOutlined style={{ color: '#ff4d4f' }} />
              <Text type="danger">
                {session.traversalState.failedMenuItems.length} 个菜单项分析失败
              </Text>
            </Space>
          </Card>
        )}
      </Space>
    </Card>
  );
};

export default SessionDetail;
