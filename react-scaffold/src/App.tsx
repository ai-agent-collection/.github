import React, { useEffect } from 'react';
import logo from './logo.svg';
import './App.css';
import { Counter, TodoList } from './components';

function App() {
  useEffect(() => {
    // 示例：组件挂载时的副作用
    console.log('App component mounted');
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <h1>React TypeScript 脚手架项目</h1>
        <p>这是一个功能完整的React + TypeScript脚手架项目</p>
        
        {/* 使用组件化的计数器 */}
        <Counter initialValue={0} step={1} />
        
        {/* 使用组件化的Todo列表 */}
        <TodoList title="我的任务列表" />

        <div className="links">
          <a
            className="App-link"
            href="https://reactjs.org"
            target="_blank"
            rel="noopener noreferrer"
          >
            学习 React
          </a>
          <a
            className="App-link"
            href="https://www.typescriptlang.org/"
            target="_blank"
            rel="noopener noreferrer"
          >
            学习 TypeScript
          </a>
          <a
            className="App-link"
            href="https://create-react-app.dev/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Create React App
          </a>
        </div>
      </header>
    </div>
  );
}

export default App;
