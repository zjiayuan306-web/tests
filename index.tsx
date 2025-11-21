import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// 调试信息
console.log('应用启动中...');
console.log('Base URL:', import.meta.env.BASE_URL);
console.log('Mode:', import.meta.env.MODE);

const rootElement = document.getElementById('root');
if (!rootElement) {
  const errorMsg = "Could not find root element to mount to";
  console.error(errorMsg);
  document.body.innerHTML = `
    <div style="padding: 20px; color: red; font-family: Arial, sans-serif;">
      <h1>应用加载失败</h1>
      <p>错误信息: ${errorMsg}</p>
      <p>请检查 HTML 中是否存在 id="root" 的元素</p>
    </div>
  `;
  throw new Error(errorMsg);
}

try {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
  console.log('应用渲染成功');
} catch (error) {
  console.error('Error rendering app:', error);
  if (rootElement) {
    rootElement.innerHTML = `
      <div style="padding: 20px; color: red; font-family: Arial, sans-serif;">
        <h1>应用加载失败</h1>
        <p>错误信息: ${error instanceof Error ? error.message : String(error)}</p>
        <p>请打开浏览器开发者工具（F12）查看详细信息</p>
        <pre style="background: #f5f5f5; padding: 10px; margin-top: 10px; overflow: auto;">
${error instanceof Error ? error.stack : String(error)}
        </pre>
      </div>
    `;
  }
}