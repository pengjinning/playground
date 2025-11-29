/**
 * Loading - Skeleton and loading state components
 */

import React from 'react';
import { Skeleton, Card, Space, Spin } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';

interface LoadingSkeletonProps {
  rows?: number;
  avatar?: boolean;
  title?: boolean;
}

/**
 * Generic skeleton loading component
 */
export const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({
  rows = 3,
  avatar = false,
  title = true,
}) => (
  <Card size="small" bordered={false}>
    <Skeleton 
      active 
      avatar={avatar} 
      title={title}
      paragraph={{ rows }}
    />
  </Card>
);

/**
 * List item skeleton
 */
export const ListItemSkeleton: React.FC<{ count?: number }> = ({ count = 3 }) => (
  <Space direction="vertical" style={{ width: '100%' }}>
    {Array.from({ length: count }).map((_, index) => (
      <Card key={index} size="small" bordered={false} style={{ marginBottom: 8 }}>
        <Skeleton active avatar title paragraph={{ rows: 1 }} />
      </Card>
    ))}
  </Space>
);

/**
 * Table skeleton
 */
export const TableSkeleton: React.FC<{ rows?: number }> = ({ rows = 5 }) => (
  <Card size="small" bordered={false}>
    <Space direction="vertical" style={{ width: '100%' }}>
      {/* Header row */}
      <Space style={{ width: '100%' }}>
        {[1, 2, 3, 4].map((i) => (
          <Skeleton.Button key={i} active size="small" style={{ width: 80 }} />
        ))}
      </Space>
      
      {/* Data rows */}
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} style={{ display: 'flex', gap: 16, padding: '8px 0' }}>
          {[1, 2, 3, 4].map((i) => (
            <Skeleton.Input key={i} active size="small" style={{ width: 80 }} />
          ))}
        </div>
      ))}
    </Space>
  </Card>
);

/**
 * Centered spinner
 */
export const CenteredSpinner: React.FC<{ tip?: string }> = ({ tip }) => (
  <div style={{ 
    display: 'flex', 
    flexDirection: 'column',
    alignItems: 'center', 
    justifyContent: 'center',
    padding: 40,
  }}>
    <Spin 
      indicator={<LoadingOutlined style={{ fontSize: 32 }} spin />}
      tip={tip}
    />
  </div>
);

/**
 * Analysis panel skeleton
 */
export const AnalysisPanelSkeleton: React.FC = () => (
  <Card size="small" bordered={false}>
    <Space direction="vertical" style={{ width: '100%' }} size="middle">
      <Skeleton.Input active style={{ width: 120 }} />
      <Skeleton active paragraph={{ rows: 2 }} />
      <Skeleton.Button active block />
      <Skeleton.Button active block />
    </Space>
  </Card>
);

/**
 * Code preview skeleton
 */
export const CodePreviewSkeleton: React.FC = () => (
  <Card size="small" bordered={false}>
    <Space direction="vertical" style={{ width: '100%' }}>
      <Space>
        <Skeleton.Button active size="small" />
        <Skeleton.Button active size="small" />
        <Skeleton.Button active size="small" />
      </Space>
      <div style={{ 
        background: '#1e1e1e', 
        borderRadius: 6, 
        padding: 16,
        minHeight: 200,
      }}>
        <Skeleton 
          active 
          title={false} 
          paragraph={{ rows: 8 }}
          style={{ opacity: 0.3 }}
        />
      </div>
    </Space>
  </Card>
);

export default LoadingSkeleton;
