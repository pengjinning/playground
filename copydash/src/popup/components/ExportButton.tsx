/**
 * ExportButton - Button to export project as ZIP
 */

import React, { useState } from 'react';
import { Button, Modal, Form, Input, Progress, Space, Typography, message } from 'antd';
import { ExportOutlined, FolderOutlined, FileOutlined } from '@ant-design/icons';
import type { Page } from '@core/types/analysis';
import type { Menu } from '@core/types/menu';
import type { Project } from '@core/types/project';
import { ProjectGenerator } from '@core/generators/project-generator';
import { exportAndDownloadProject, calculateProjectSize } from '@core/generators/zip-exporter';

const { Text } = Typography;

interface ExportButtonProps {
  pages: Page[];
  menu?: Menu;
  sessionId: string;
  disabled?: boolean;
}

interface ExportFormValues {
  projectName: string;
}

const ExportButton: React.FC<ExportButtonProps> = ({
  pages,
  menu,
  sessionId,
  disabled = false,
}) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [project, setProject] = useState<Project | null>(null);
  const [form] = Form.useForm<ExportFormValues>();

  const handleExport = async (values: ExportFormValues) => {
    if (pages.length === 0) {
      message.warning('没有可导出的页面');
      return;
    }

    setExporting(true);
    setProgress(10);

    try {
      // Generate project
      const generator = new ProjectGenerator({
        sessionId,
        name: values.projectName,
        framework: 'react-antd',
        includeReadme: true,
        outputFormat: 'zip',
      });

      setProgress(30);

      const generatedProject = await generator.generate(pages, menu);
      setProject(generatedProject);

      setProgress(70);

      // Export as ZIP
      await exportAndDownloadProject(generatedProject);

      setProgress(100);

      message.success('项目导出成功！');

      // Close modal after a short delay
      setTimeout(() => {
        setModalOpen(false);
        setExporting(false);
        setProgress(0);
      }, 1000);
    } catch (error) {
      console.error('Export failed:', error);
      message.error('导出失败：' + (error instanceof Error ? error.message : '未知错误'));
      setExporting(false);
      setProgress(0);
    }
  };

  const handleCancel = () => {
    if (!exporting) {
      setModalOpen(false);
      form.resetFields();
      setProject(null);
    }
  };

  const projectSize = project ? calculateProjectSize(project) : null;

  return (
    <>
      <Button
        type="primary"
        icon={<ExportOutlined />}
        onClick={() => setModalOpen(true)}
        disabled={disabled || pages.length === 0}
        block
      >
        导出项目
      </Button>

      <Modal
        title="导出项目"
        open={modalOpen}
        onCancel={handleCancel}
        footer={null}
        width={480}
        maskClosable={!exporting}
        closable={!exporting}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleExport}
          initialValues={{
            projectName: 'my-admin',
          }}
        >
          <Form.Item
            name="projectName"
            label="项目名称"
            rules={[
              { required: true, message: '请输入项目名称' },
              { pattern: /^[a-z][a-z0-9-]*$/, message: '项目名称只能包含小写字母、数字和连字符，且以字母开头' },
            ]}
          >
            <Input 
              placeholder="my-admin" 
              disabled={exporting}
              prefix={<FolderOutlined />}
            />
          </Form.Item>

          {/* Export Info */}
          <div style={{ marginBottom: 16 }}>
            <Space direction="vertical" style={{ width: '100%' }}>
              <div>
                <Text type="secondary">页面数量：</Text>
                <Text strong>{pages.length}</Text>
              </div>
              {menu && (
                <div>
                  <Text type="secondary">菜单项：</Text>
                  <Text strong>{menu.items.length} 个顶级菜单</Text>
                </div>
              )}
              <div>
                <Text type="secondary">框架：</Text>
                <Text strong>React + Ant Design + Vite</Text>
              </div>
            </Space>
          </div>

          {/* Progress */}
          {exporting && (
            <div style={{ marginBottom: 16 }}>
              <Progress 
                percent={progress} 
                status={progress === 100 ? 'success' : 'active'}
                strokeColor={{
                  '0%': '#108ee9',
                  '100%': '#87d068',
                }}
              />
              <Text type="secondary">
                {progress < 30 && '正在生成项目结构...'}
                {progress >= 30 && progress < 70 && '正在生成页面组件...'}
                {progress >= 70 && progress < 100 && '正在打包 ZIP...'}
                {progress === 100 && '导出完成！'}
              </Text>
            </div>
          )}

          {/* Project Info */}
          {projectSize && !exporting && (
            <div style={{ 
              marginBottom: 16, 
              padding: 12, 
              background: '#f5f5f5', 
              borderRadius: 6 
            }}>
              <Space direction="vertical" size="small">
                <div>
                  <FileOutlined style={{ marginRight: 8 }} />
                  <Text>文件数量：{projectSize.fileCount}</Text>
                </div>
                <div>
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    总大小：{(projectSize.totalSize / 1024).toFixed(2)} KB
                  </Text>
                </div>
              </Space>
            </div>
          )}

          <Form.Item style={{ marginBottom: 0 }}>
            <Space style={{ width: '100%', justifyContent: 'flex-end' }}>
              <Button onClick={handleCancel} disabled={exporting}>
                取消
              </Button>
              <Button 
                type="primary" 
                htmlType="submit" 
                loading={exporting}
                icon={<ExportOutlined />}
              >
                {exporting ? '导出中...' : '导出 ZIP'}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default ExportButton;
