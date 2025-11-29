/**
 * ErrorBoundary - React error boundary for graceful error handling
 */

import { Component, ErrorInfo, ReactNode } from 'react';
import { Result, Button, Typography } from 'antd';
import { ReloadOutlined, BugOutlined } from '@ant-design/icons';

const { Paragraph, Text } = Typography;

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
    errorInfo: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error, errorInfo: null };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('[ErrorBoundary] Caught error:', error, errorInfo);
    this.setState({ errorInfo });
  }

  private handleRetry = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <Result
          status="error"
          icon={<BugOutlined />}
          title="出错了"
          subTitle="抱歉，发生了意外错误"
          extra={[
            <Button 
              key="retry" 
              type="primary" 
              icon={<ReloadOutlined />} 
              onClick={this.handleRetry}
            >
              重试
            </Button>,
          ]}
        >
          {this.state.error && (
            <div style={{ textAlign: 'left', background: '#f5f5f5', padding: 16, borderRadius: 8 }}>
              <Paragraph>
                <Text strong>错误信息：</Text>
              </Paragraph>
              <Paragraph>
                <Text type="danger" code>
                  {this.state.error.toString()}
                </Text>
              </Paragraph>
              {this.state.errorInfo && (
                <>
                  <Paragraph>
                    <Text strong>调用栈：</Text>
                  </Paragraph>
                  <pre style={{ 
                    fontSize: 11, 
                    maxHeight: 200, 
                    overflow: 'auto',
                    background: '#fff',
                    padding: 8,
                    borderRadius: 4,
                  }}>
                    {this.state.errorInfo.componentStack}
                  </pre>
                </>
              )}
            </div>
          )}
        </Result>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
