## 1. Architecture design

```mermaid
graph TD
  A[User Browser] --> B[React Frontend Application]
  B --> C[Configuration Service]
  B --> D[External Service Integration]
  D --> E[FastGPT External Service]

  subgraph "Frontend Layer"
    B
    C
    D
  end

  subgraph "External Services"
    E
  end
```

## 2. Technology Description

- Frontend: React@18 + tailwindcss@3 + vite
- Initialization Tool: vite-init
- Backend: None (纯前端应用)
- 状态管理: React Context API
- 路由管理: React Router v6

## 3. Route definitions

| Route | Purpose |
|-------|---------|
| / | 主应用页面，包含完整的导航和内容展示 |
| /due-diligence-input | 尽调报告录入功能页面 |
| /project-approval-input | 立项报告录入功能页面 |
| /report-generation | 尽调报告生成功能页面 |

## 4. Configuration Management

### 4.1 外部服务配置
```javascript
// config/externalServices.js
export const externalServiceUrls = {
  dueDiligenceInput: 'https://cloud.fastgpt.io/chat/share?shareId=xCGYMrrG6zh2eNv96zFQ979Y',
  projectApprovalInput: 'https://cloud.fastgpt.io/chat/share?shareId=xCGYMrrG6zh2eNv96zFQ979Y',
  reportGeneration: 'https://cloud.fastgpt.io/chat/share?shareId=xCGYMrrG6zh2eNv96zFQ979Y'
};

// 支持运行时动态更新
export const updateServiceUrl = (serviceName, newUrl) => {
  externalServiceUrls[serviceName] = newUrl;
};
```

### 4.2 iframe集成配置
```javascript
// config/iframeConfig.js
export const iframeConfig = {
  style: {
    width: '100%',
    height: '100%',
    border: 'none'
  },
  attributes: {
    frameborder: '0',
    allow: 'microphone *; *',
    sandbox: 'allow-same-origin allow-scripts allow-forms'
  }
};
```

## 5. Component Architecture

```mermaid
graph TD
  A[App Root] --> B[Header Component]
  A --> C[Sidebar Component]
  A --> D[Main Content Component]
  D --> E[External Service Loader]
  E --> F[iframe Wrapper]
  F --> G[External Service]

  subgraph "React Components"
    A
    B
    C
    D
    E
    F
  end

  subgraph "External Integration"
    G
  end
```

## 6. State Management

### 6.1 应用状态结构
```typescript
interface AppState {
  currentRoute: string;
  sidebarCollapsed: boolean;
  loading: boolean;
  currentService: string | null;
}

interface ExternalServiceState {
  urls: Record<string, string>;
  loadingStates: Record<string, boolean>;
  errorStates: Record<string, string | null>;
}
```

### 6.2 状态管理实现
```javascript
// contexts/AppContext.js
import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [currentService, setCurrentService] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const loadExternalService = (serviceName) => {
    setLoading(true);
    setCurrentService(serviceName);
    // 模拟加载延迟
    setTimeout(() => setLoading(false), 500);
  };

  return (
    <AppContext.Provider value={{
      currentService,
      loading,
      loadExternalService
    }}>
      {children}
    </AppContext.Provider>
  );
};
```

## 7. Security Considerations

### 7.1 iframe安全策略
- 使用sandbox属性限制iframe权限
- 配置CSP策略防止XSS攻击
- 对加载的外部URL进行验证

### 7.2 配置安全
- 外部服务URL存储在单独的配置文件中
- 支持环境变量覆盖默认配置
- 敏感信息不暴露在客户端代码中