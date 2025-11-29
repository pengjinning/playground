/**
 * Project Generator - Generates complete Vite + React + Antd project
 */

import type { Page } from '../types/analysis';
import type { Menu, MenuItem } from '../types/menu';
import type { 
  Project, 
  ProjectFile, 
  ProjectGenerationOptions,
  FileType,
} from '../types/project';
import { generateId } from '../utils/dom-utils';

/**
 * Menu item for route config
 */
interface RouteMenuItem {
  key: string;
  path: string;
  title: string;
  icon?: string;
  children?: RouteMenuItem[];
}

/**
 * Project Generator Class
 */
export class ProjectGenerator {
  private options: ProjectGenerationOptions;
  private files: ProjectFile[] = [];
  private projectId: string;
  private requiredRouteComponents: Map<string, string> = new Map();
  private generatedComponents: Set<string> = new Set();
  
  constructor(options: ProjectGenerationOptions) {
    this.options = options;
    this.projectId = generateId();
  }
  
  /**
   * Generate complete project from analyzed pages and menu
   */
  async generate(pages: Page[], menu?: Menu): Promise<Project> {
    this.files = [];
    this.requiredRouteComponents = new Map();
    this.generatedComponents = new Set();
    
    // Generate project structure files
    await this.generatePackageJson();
    await this.generateViteConfig();
    await this.generateTsConfig();
    await this.generateIndexHtml();
    await this.generateMainTsx();
    await this.generateAppTsx(menu);
    
    // Generate layout
    await this.generateLayout();
    
    // Generate router config
    await this.generateRouter(pages, menu);
    
    // Generate menu config (fallback when no menu structure detected)
    await this.generateMenuConfig(menu);
    
    // Generate page components
    for (const page of pages) {
      await this.generatePageComponent(page);
    }
    
    // Generate common components
    await this.generateCommonComponents();

    // Ensure every route component has at least a placeholder implementation
    await this.ensureAllRouteComponents();
    
    // Generate README if requested
    if (this.options.includeReadme) {
      await this.generateReadme();
    }
    
    // Generate gitignore
    await this.generateGitignore();
    
    return {
      id: this.projectId,
      sessionId: this.options.sessionId,
      name: this.options.name,
      framework: this.options.framework,
      version: '1.0.0',
      files: this.files,
      totalFiles: this.files.length,
      createdAt: Date.now(),
    };
  }
  
  /**
   * Add file to project
   */
  private addFile(
    path: string,
    filename: string,
    content: string,
    type: FileType,
    sourcePageId?: string
  ): void {
    this.files.push({
      id: generateId(),
      projectId: this.projectId,
      path,
      filename,
      type,
      content,
      sourcePageId,
      createdAt: Date.now(),
    });
  }
  
  /**
   * Generate package.json
   */
  private async generatePackageJson(): Promise<void> {
    const content = JSON.stringify({
      name: this.options.name.toLowerCase().replace(/\s+/g, '-'),
      private: true,
      version: '1.0.0',
      type: 'module',
      scripts: {
        dev: 'vite',
        build: 'tsc && vite build',
        preview: 'vite preview',
        lint: 'eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0',
      },
      dependencies: {
        '@ant-design/icons': '^5.3.0',
        'antd': '^5.15.0',
        'react': '^18.2.0',
        'react-dom': '^18.2.0',
        'react-router-dom': '^6.22.0',
      },
      devDependencies: {
        '@types/react': '^18.2.56',
        '@types/react-dom': '^18.2.19',
        '@typescript-eslint/eslint-plugin': '^7.0.2',
        '@typescript-eslint/parser': '^7.0.2',
        '@vitejs/plugin-react': '^4.2.1',
        'eslint': '^8.56.0',
        'eslint-plugin-react-hooks': '^4.6.0',
        'eslint-plugin-react-refresh': '^0.4.5',
        'typescript': '^5.3.3',
        'vite': '^5.1.4',
      },
    }, null, 2);
    
    this.addFile('', 'package.json', content, 'config');
  }
  
  /**
   * Generate vite.config.ts
   */
  private async generateViteConfig(): Promise<void> {
    const content = `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components'),
      '@pages': path.resolve(__dirname, './src/pages'),
      '@layouts': path.resolve(__dirname, './src/layouts'),
      '@hooks': path.resolve(__dirname, './src/hooks'),
      '@utils': path.resolve(__dirname, './src/utils'),
    },
  },
  server: {
    port: 3000,
    open: true,
  },
});
`;
    
    this.addFile('', 'vite.config.ts', content, 'config');
  }
  
  /**
   * Generate tsconfig.json
   */
  private async generateTsConfig(): Promise<void> {
    const content = JSON.stringify({
      compilerOptions: {
        target: 'ES2020',
        useDefineForClassFields: true,
        lib: ['ES2020', 'DOM', 'DOM.Iterable'],
        module: 'ESNext',
        skipLibCheck: true,
        moduleResolution: 'bundler',
        allowImportingTsExtensions: true,
        resolveJsonModule: true,
        isolatedModules: true,
        noEmit: true,
        jsx: 'react-jsx',
        strict: true,
        noUnusedLocals: true,
        noUnusedParameters: true,
        noFallthroughCasesInSwitch: true,
        baseUrl: '.',
        paths: {
          '@/*': ['src/*'],
          '@components/*': ['src/components/*'],
          '@pages/*': ['src/pages/*'],
          '@layouts/*': ['src/layouts/*'],
          '@hooks/*': ['src/hooks/*'],
          '@utils/*': ['src/utils/*'],
        },
      },
      include: ['src'],
      references: [{ path: './tsconfig.node.json' }],
    }, null, 2);
    
    this.addFile('', 'tsconfig.json', content, 'config');
    
    // tsconfig.node.json
    const nodeConfig = JSON.stringify({
      compilerOptions: {
        composite: true,
        skipLibCheck: true,
        module: 'ESNext',
        moduleResolution: 'bundler',
        allowSyntheticDefaultImports: true,
      },
      include: ['vite.config.ts'],
    }, null, 2);
    
    this.addFile('', 'tsconfig.node.json', content, 'config');
    this.files[this.files.length - 1].content = nodeConfig;
  }
  
  /**
   * Generate index.html
   */
  private async generateIndexHtml(): Promise<void> {
    const content = `<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${this.options.name}</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`;
    
    this.addFile('', 'index.html', content, 'other');
  }
  
  /**
   * Generate main.tsx
   */
  private async generateMainTsx(): Promise<void> {
    const content = `import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ConfigProvider locale={zhCN}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ConfigProvider>
  </React.StrictMode>
);
`;
    
    this.addFile('src', 'main.tsx', content, 'component');
    
    // Generate index.css
    const cssContent = `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body, #root {
  height: 100%;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}
`;
    
    this.addFile('src', 'index.css', cssContent, 'style');
  }
  
  /**
   * Generate App.tsx
   */
  private async generateAppTsx(menu?: Menu): Promise<void> {
    const hasMenu = menu && menu.items.length > 0;
    
    const content = `import { Routes, Route } from 'react-router-dom';
import MainLayout from '@layouts/MainLayout';
import routes from './router';

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout${hasMenu ? '' : ' collapsed={false}'} />}>
        {routes.map((route) => (
          <Route
            key={route.path}
            path={route.path}
            element={<route.component />}
          />
        ))}
      </Route>
    </Routes>
  );
}

export default App;
`;
    
    this.addFile('src', 'App.tsx', content, 'component');
  }
  
  /**
   * Generate MainLayout
   */
  private async generateLayout(): Promise<void> {
    const content = `import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Layout, Menu, theme, Avatar, Dropdown, Space } from 'antd';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
  LogoutOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { menuConfig } from '@/config/menu';

const { Header, Sider, Content } = Layout;

interface MainLayoutProps {
  collapsed?: boolean;
}

const MainLayout: React.FC<MainLayoutProps> = ({ collapsed: defaultCollapsed = false }) => {
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const navigate = useNavigate();
  const location = useLocation();
  
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const handleMenuClick: MenuProps['onClick'] = ({ key }) => {
    navigate(key);
  };

  const userMenuItems: MenuProps['items'] = [
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: '设置',
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: '退出登录',
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider trigger={null} collapsible collapsed={collapsed}>
        <div
          style={{
            height: 32,
            margin: 16,
            background: 'rgba(255, 255, 255, 0.2)',
            borderRadius: 6,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontWeight: 'bold',
          }}
        >
          {collapsed ? 'A' : 'Admin'}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuConfig}
          onClick={handleMenuClick}
        />
      </Sider>
      <Layout>
        <Header
          style={{
            padding: '0 16px',
            background: colorBgContainer,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{ cursor: 'pointer', fontSize: 18 }}
            onClick={() => setCollapsed(!collapsed)}
          >
            {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          </div>
          <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
            <Space style={{ cursor: 'pointer' }}>
              <Avatar size="small" icon={<UserOutlined />} />
              <span>管理员</span>
            </Space>
          </Dropdown>
        </Header>
        <Content
          style={{
            margin: '24px 16px',
            padding: 24,
            minHeight: 280,
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
            overflow: 'auto',
          }}
        >
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
`;
    
    this.addFile('src/layouts', 'MainLayout.tsx', content, 'layout');
    
    // Create layouts index
    const indexContent = `export { default as MainLayout } from './MainLayout';
`;
    
    this.addFile('src/layouts', 'index.ts', indexContent, 'other');
  }
  
  /**
   * Generate router config
   */
  private async generateRouter(pages: Page[], menu?: Menu): Promise<void> {
    const routes: Array<{ path: string; component: string; title: string }> = [];
    
    // Add home route
    routes.push({
      path: '/',
      component: 'HomePage',
      title: '首页',
    });
    this.requiredRouteComponents.set('HomePage', '首页');
    
    // Generate routes from menu
    if (menu) {
      const addRoutes = (items: MenuItem[]) => {
        for (const item of items) {
          if (item.path && item.path !== '#') {
            const componentName = this.pathToComponentName(item.path);
            if (!routes.find(r => r.path === item.path)) {
              routes.push({
                path: item.path,
                component: componentName,
                title: item.title,
              });
              this.requiredRouteComponents.set(componentName, item.title || componentName);
            }
          }
          if (item.children) {
            addRoutes(item.children);
          }
        }
      };
      addRoutes(menu.items);
    }
    
    // Add routes from analyzed pages
    for (const page of pages) {
      const path = page.path || `/${page.id}`;
      if (!routes.find(r => r.path === path)) {
        const componentName = this.pathToComponentName(path);
        routes.push({
          path,
          component: componentName,
          title: page.title,
        });
        this.requiredRouteComponents.set(componentName, page.title || componentName);
      }
    }
    
    // Generate imports and route array
    const imports = routes.map(r => 
      `import ${r.component} from '@pages/${r.component}';`
    ).join('\n');
    
    const routeArray = routes.map(r => `  {
    path: '${r.path}',
    component: ${r.component},
    title: '${r.title}',
  }`).join(',\n');
    
    const content = `import { lazy } from 'react';

${imports}

export interface RouteConfig {
  path: string;
  component: React.LazyExoticComponent<React.FC> | React.FC;
  title: string;
  children?: RouteConfig[];
}

const routes: RouteConfig[] = [
${routeArray}
];

export default routes;
`;
    
    this.addFile('src', 'router.tsx', content, 'route');
  }
  
  /**
   * Generate menu config
   */
  private async generateMenuConfig(menu?: Menu): Promise<void> {
    const generateMenuItems = (items: MenuItem[]): RouteMenuItem[] => {
      return items.map(item => ({
        key: item.path || `#${item.id}`,
        path: item.path || '',
        title: item.title,
        icon: item.icon,
        children: item.children ? generateMenuItems(item.children) : undefined,
      }));
    };
    
    const hasMenuItems = Boolean(menu?.items && menu.items.length > 0);
    const menuItems = hasMenuItems
      ? generateMenuItems(menu!.items)
      : [{ key: '/', path: '/', title: '仪表盘', icon: 'home' }];
    
    const generateAntdMenuItems = (items: RouteMenuItem[], indent: number = 2): string => {
      const spaces = '  '.repeat(indent);
      return items.map(item => {
        const iconComponent = item.icon ? this.cssClassToIcon(item.icon) : 'AppstoreOutlined';
        const hasChildren = item.children && item.children.length > 0;
        
        if (hasChildren) {
          return `${spaces}{
${spaces}  key: '${item.key}',
${spaces}  icon: <${iconComponent} />,
${spaces}  label: '${item.title}',
${spaces}  children: [
${generateAntdMenuItems(item.children!, indent + 2)}
${spaces}  ],
${spaces}}`;
        } else {
          return `${spaces}{
${spaces}  key: '${item.key}',
${spaces}  icon: <${iconComponent} />,
${spaces}  label: '${item.title}',
${spaces}}`;
        }
      }).join(',\n');
    };
    
    // Collect all icons used
    const collectIcons = (items: RouteMenuItem[]): Set<string> => {
      const icons = new Set<string>();
      for (const item of items) {
        icons.add(item.icon ? this.cssClassToIcon(item.icon) : 'AppstoreOutlined');
        if (item.children) {
          collectIcons(item.children).forEach(i => icons.add(i));
        }
      }
      return icons;
    };
    
    const usedIcons = collectIcons(menuItems);
    const iconImports = Array.from(usedIcons).join(',\n  ');
    
    const content = `import type { MenuProps } from 'antd';
import {
  ${iconImports}
} from '@ant-design/icons';

type MenuItem = Required<MenuProps>['items'][number];

export const menuConfig: MenuItem[] = [
${generateAntdMenuItems(menuItems)}
];

export const menuData = ${JSON.stringify(menuItems, null, 2)};
`;
    
    this.addFile('src/config', 'menu.tsx', content, 'config');
  }
  
  /**
   * Generate page component
   */
  private async generatePageComponent(page: Page): Promise<void> {
    const componentName = this.pathToComponentName(page.path || `/${page.id}`);
    
    // Collect component imports based on detected components
    const imports = new Set<string>();
    imports.add('Typography');
    imports.add('Space');
    
    for (const comp of page.components) {
      switch (comp.type) {
        case 'table':
          imports.add('Table');
          imports.add('Button');
          break;
        case 'form':
          imports.add('Form');
          imports.add('Input');
          imports.add('Button');
          break;
        case 'card':
          imports.add('Card');
          break;
        case 'button':
          imports.add('Button');
          break;
        case 'modal':
          imports.add('Modal');
          break;
        case 'tabs':
          imports.add('Tabs');
          break;
      }
    }
    
    const importList = Array.from(imports).join(', ');
    
    // Generate component content based on detected components
    let componentContent = '';
    
    const tableComp = page.components.find(c => c.type === 'table');
    if (tableComp) {
      componentContent += this.generateTableCode(tableComp);
    }
    
    const formComp = page.components.find(c => c.type === 'form');
    if (formComp) {
      componentContent += this.generateFormCode(formComp);
    }
    
    if (!componentContent) {
      componentContent = `      <Typography.Text type="secondary">
        该页面内容正在建设中...
      </Typography.Text>`;
    }
    
    const content = `import React from 'react';
import { ${importList} } from 'antd';

const { Title } = Typography;

const ${componentName}: React.FC = () => {
  return (
    <Space direction="vertical" style={{ width: '100%' }} size="large">
      <Title level={4}>${page.title || componentName}</Title>
${componentContent}
    </Space>
  );
};

export default ${componentName};
`;
    
    this.addFile('src/pages', `${componentName}.tsx`, content, 'page', page.id);
    this.generatedComponents.add(componentName);
  }
  
  /**
   * Generate table code
   */
  private generateTableCode(component: { config: unknown }): string {
    const config = component.config as { columns?: Array<{ title: string; key: string }> };
    const columns = config.columns || [
      { title: 'ID', key: 'id' },
      { title: '名称', key: 'name' },
      { title: '状态', key: 'status' },
      { title: '操作', key: 'action' },
    ];
    
    const columnsCode = columns.map(col => {
      if (col.key === 'action') {
        return `    {
      title: '${col.title}',
      key: 'action',
      render: () => (
        <Space>
          <Button type="link" size="small">编辑</Button>
          <Button type="link" size="small" danger>删除</Button>
        </Space>
      ),
    }`;
      }
      return `    { title: '${col.title}', dataIndex: '${col.key}', key: '${col.key}' }`;
    }).join(',\n');
    
    return `      <Table
        columns={[
${columnsCode}
        ]}
        dataSource={[]}
        pagination={{ pageSize: 10 }}
      />
`;
  }
  
  /**
   * Generate form code
   */
  private generateFormCode(component: { config: unknown }): string {
    const config = component.config as { fields?: Array<{ label: string; name: string; type: string }> };
    const fields = config.fields || [
      { label: '名称', name: 'name', type: 'input' },
      { label: '描述', name: 'description', type: 'textarea' },
    ];
    
    const fieldsCode = fields.map(field => {
      return `        <Form.Item label="${field.label}" name="${field.name}">
          <Input ${field.type === 'textarea' ? 'as={Input.TextArea} ' : ''}placeholder="请输入${field.label}" />
        </Form.Item>`;
    }).join('\n');
    
    return `      <Card title="表单">
        <Form layout="vertical">
${fieldsCode}
          <Form.Item>
            <Button type="primary">提交</Button>
          </Form.Item>
        </Form>
      </Card>
`;
  }
  
  /**
   * Generate common components
   */
  private async generateCommonComponents(): Promise<void> {
    // Generate HomePage
    const homePageContent = `import React from 'react';
import { Card, Col, Row, Statistic, Typography } from 'antd';
import {
  UserOutlined,
  ShoppingCartOutlined,
  FileTextOutlined,
  DollarOutlined,
} from '@ant-design/icons';

const { Title } = Typography;

const HomePage: React.FC = () => {
  return (
    <div>
      <Title level={4}>仪表盘</Title>
      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="用户总数"
              value={1128}
              prefix={<UserOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="订单总数"
              value={93}
              prefix={<ShoppingCartOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="文章数量"
              value={256}
              prefix={<FileTextOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="销售额"
              value={11280}
              precision={2}
              prefix={<DollarOutlined />}
              suffix="元"
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default HomePage;
`;
    
    this.addFile('src/pages', 'HomePage.tsx', homePageContent, 'page');
    this.generatedComponents.add('HomePage');
    
    // Generate pages index
    const pagesIndex = `export { default as HomePage } from './HomePage';
`;
    
    this.addFile('src/pages', 'index.ts', pagesIndex, 'other');
  }

  /**
   * Ensure every route component exists by creating placeholders when needed
   */
  private async ensureAllRouteComponents(): Promise<void> {
    for (const [componentName, title] of this.requiredRouteComponents.entries()) {
      if (this.generatedComponents.has(componentName)) {
        continue;
      }

      const content = `import React from 'react';
import { Typography, Space } from 'antd';

const ${componentName}: React.FC = () => {
  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Typography.Title level={4}>${title || componentName}</Typography.Title>
      <Typography.Text type="secondary">
        该页面内容尚未自动生成，请在此处补充真实界面。
      </Typography.Text>
    </Space>
  );
};

export default ${componentName};
`;

      this.addFile('src/pages', `${componentName}.tsx`, content, 'page');
      this.generatedComponents.add(componentName);
    }
  }
  
  /**
   * Generate README
   */
  private async generateReadme(): Promise<void> {
    const content = `# ${this.options.name}

This project was generated by Admin Clone Extension.

## Getting Started

\`\`\`bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
\`\`\`

## Tech Stack

- React 18
- Ant Design 5
- TypeScript
- Vite
- React Router 6

## Project Structure

\`\`\`
src/
├── components/     # Reusable components
├── config/         # Configuration files
├── hooks/          # Custom React hooks
├── layouts/        # Layout components
├── pages/          # Page components
├── utils/          # Utility functions
├── App.tsx         # Main App component
├── main.tsx        # Entry point
└── router.tsx      # Route configuration
\`\`\`

## License

MIT
`;
    
    this.addFile('', 'README.md', content, 'other');
  }
  
  /**
   * Generate .gitignore
   */
  private async generateGitignore(): Promise<void> {
    const content = `# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

node_modules
dist
dist-ssr
*.local

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?
`;
    
    this.addFile('', '.gitignore', content, 'other');
  }
  
  /**
   * Convert path to component name
   */
  private pathToComponentName(path: string): string {
    if (path === '/' || path === '') {
      return 'HomePage';
    }
    
    return path
      .split('/')
      .filter(Boolean)
      .map(part => part.charAt(0).toUpperCase() + part.slice(1))
      .join('') + 'Page';
  }
  
  /**
   * Convert CSS class to Antd icon component name
   */
  private cssClassToIcon(cssClass: string): string {
    const iconMap: Record<string, string> = {
      'home': 'HomeOutlined',
      'dashboard': 'DashboardOutlined',
      'user': 'UserOutlined',
      'users': 'TeamOutlined',
      'team': 'TeamOutlined',
      'setting': 'SettingOutlined',
      'settings': 'SettingOutlined',
      'cog': 'SettingOutlined',
      'list': 'UnorderedListOutlined',
      'table': 'TableOutlined',
      'form': 'FormOutlined',
      'edit': 'EditOutlined',
      'file': 'FileOutlined',
      'folder': 'FolderOutlined',
      'chart': 'BarChartOutlined',
      'bar-chart': 'BarChartOutlined',
      'pie-chart': 'PieChartOutlined',
      'line-chart': 'LineChartOutlined',
      'shopping': 'ShoppingOutlined',
      'shop': 'ShopOutlined',
      'cart': 'ShoppingCartOutlined',
      'order': 'ShoppingCartOutlined',
      'money': 'DollarOutlined',
      'dollar': 'DollarOutlined',
      'calendar': 'CalendarOutlined',
      'message': 'MessageOutlined',
      'mail': 'MailOutlined',
      'notification': 'BellOutlined',
      'bell': 'BellOutlined',
      'search': 'SearchOutlined',
      'plus': 'PlusOutlined',
      'delete': 'DeleteOutlined',
      'check': 'CheckOutlined',
      'close': 'CloseOutlined',
      'lock': 'LockOutlined',
      'unlock': 'UnlockOutlined',
      'eye': 'EyeOutlined',
      'download': 'DownloadOutlined',
      'upload': 'UploadOutlined',
      'cloud': 'CloudOutlined',
      'database': 'DatabaseOutlined',
      'api': 'ApiOutlined',
      'code': 'CodeOutlined',
      'bug': 'BugOutlined',
      'tool': 'ToolOutlined',
      'star': 'StarOutlined',
      'heart': 'HeartOutlined',
      'like': 'LikeOutlined',
      'comment': 'CommentOutlined',
      'share': 'ShareAltOutlined',
      'link': 'LinkOutlined',
      'picture': 'PictureOutlined',
      'image': 'PictureOutlined',
      'video': 'VideoCameraOutlined',
      'audio': 'SoundOutlined',
      'tag': 'TagOutlined',
      'tags': 'TagsOutlined',
      'filter': 'FilterOutlined',
      'sort': 'SortAscendingOutlined',
      'export': 'ExportOutlined',
      'import': 'ImportOutlined',
      'print': 'PrinterOutlined',
      'copy': 'CopyOutlined',
      'reload': 'ReloadOutlined',
      'sync': 'SyncOutlined',
      'menu': 'MenuOutlined',
      'app': 'AppstoreOutlined',
      'appstore': 'AppstoreOutlined',
      'box': 'InboxOutlined',
      'inbox': 'InboxOutlined',
      'gift': 'GiftOutlined',
      'profile': 'ProfileOutlined',
      'solution': 'SolutionOutlined',
      'project': 'ProjectOutlined',
      'safety': 'SafetyOutlined',
      'security': 'SecurityScanOutlined',
      'audit': 'AuditOutlined',
      'fund': 'FundOutlined',
      'stock': 'StockOutlined',
      'rise': 'RiseOutlined',
      'fall': 'FallOutlined',
      'global': 'GlobalOutlined',
      'environment': 'EnvironmentOutlined',
      'location': 'EnvironmentOutlined',
      'bank': 'BankOutlined',
      'insurance': 'InsuranceOutlined',
      'container': 'ContainerOutlined',
      'layout': 'LayoutOutlined',
      'block': 'BlockOutlined',
      'cluster': 'ClusterOutlined',
      'deployment': 'DeploymentUnitOutlined',
      'experiment': 'ExperimentOutlined',
      'thunder': 'ThunderboltOutlined',
    };
    
    // Try to match icon from CSS class
    const classLower = cssClass.toLowerCase();
    for (const [key, icon] of Object.entries(iconMap)) {
      if (classLower.includes(key)) {
        return icon;
      }
    }
    
    return 'AppstoreOutlined';
  }
}
