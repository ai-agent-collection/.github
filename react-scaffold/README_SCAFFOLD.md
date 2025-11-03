# React TypeScript 脚手架项目

这是一个功能完整的React + TypeScript脚手架项目，包含了现代React开发的最佳实践和常用功能。

## 🚀 特性

- ✅ **React 19** - 最新版本的React
- ✅ **TypeScript** - 类型安全的JavaScript
- ✅ **组件化架构** - 可复用的组件设计
- ✅ **Hooks** - 使用现代React Hooks (useState, useEffect)
- ✅ **响应式设计** - 移动端友好的界面
- ✅ **ESLint配置** - 代码质量保证
- ✅ **测试配置** - Jest + Testing Library

## 📦 包含的组件

### 1. Counter 组件
- 可配置初始值和步长的计数器
- 展示了基本的状态管理和事件处理

### 2. TodoList 组件
- 完整的任务管理功能
- 添加、删除、标记完成任务
- 展示了列表渲染和复杂状态管理

## 🛠️ 技术栈

- **React 19.2.0** - UI框架
- **TypeScript 4.9.5** - 类型系统
- **React Scripts 5.0.1** - 构建工具
- **Testing Library** - 测试工具
- **Web Vitals** - 性能监控

## 📁 项目结构

```
react-scaffold/
├── public/                 # 静态资源
├── src/
│   ├── components/         # 可复用组件
│   │   ├── Counter.tsx     # 计数器组件
│   │   ├── TodoList.tsx    # 任务列表组件
│   │   └── index.ts        # 组件导出
│   ├── App.tsx             # 主应用组件
│   ├── App.css             # 应用样式
│   ├── index.tsx           # 应用入口
│   └── ...
├── package.json            # 项目配置
├── tsconfig.json           # TypeScript配置
└── README.md               # 项目说明
```

## 🚀 快速开始

### 安装依赖
```bash
cd react-scaffold
npm install
```

### 启动开发服务器
```bash
npm start
```

应用将在 http://localhost:3000 启动

### 构建生产版本
```bash
npm run build
```

### 运行测试
```bash
npm test
```

## 🎯 功能演示

### 计数器功能
- 点击"增加"按钮增加计数
- 点击"减少"按钮减少计数
- 点击"重置"按钮重置为初始值

### 任务列表功能
- 在输入框中输入任务内容
- 按回车或点击"添加"按钮添加任务
- 点击任务文本切换完成状态
- 点击"删除"按钮移除任务
- 显示总任务数和已完成任务数

## 🎨 样式特性

- **深色主题** - 现代化的深色界面
- **响应式布局** - 适配各种屏幕尺寸
- **动画效果** - 平滑的交互动画
- **悬停效果** - 丰富的用户反馈

## 🔧 自定义配置

### 开发服务器配置
项目已配置为在端口12000启动，并允许外部访问：
```json
{
  "scripts": {
    "start": "BROWSER=none HOST=0.0.0.0 PORT=12000 react-scripts start"
  }
}
```

### TypeScript配置
使用严格的TypeScript配置，确保类型安全。

## 📚 学习资源

- [React 官方文档](https://reactjs.org)
- [TypeScript 官方文档](https://www.typescriptlang.org/)
- [Create React App 文档](https://create-react-app.dev/)

## 🤝 贡献

欢迎提交Issue和Pull Request来改进这个脚手架项目！

## 📄 许可证

MIT License