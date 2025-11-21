# 部署空白页面修复指南

## 问题诊断

如果部署后显示空白页面，请按以下步骤检查：

### 1. 检查浏览器控制台（最重要）

1. 打开部署的网站
2. 按 `F12` 打开开发者工具
3. 查看 **Console** 标签页的错误信息
4. 查看 **Network** 标签页，检查资源是否加载成功

常见错误：
- `404` 错误：资源路径问题（base 路径配置错误）
- `Failed to fetch`：网络问题或 CORS 问题
- `Uncaught Error`：JavaScript 执行错误

### 2. 检查构建日志

**Vercel:**
- 进入项目 → Deployments → 查看最新的构建日志
- 检查是否有构建错误

**GitHub Pages:**
- 进入仓库 → Actions → 查看最新的工作流运行
- 检查构建步骤是否成功

## 修复步骤

### Vercel 部署配置

1. **环境变量设置**
   - 进入 Vercel 项目 Settings → Environment Variables
   - 添加：
     - `VITE_GEMINI_API_KEY` = 你的 API Key
     - `VITE_BASE_PATH` = `/` （可选，默认会自动检测）

2. **项目设置**
   - Framework Preset: `Vite`
   - Root Directory: `./`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

3. **重新部署**
   - 推送代码后会自动重新部署
   - 或手动点击 "Redeploy"

### GitHub Pages 部署配置

1. **启用 GitHub Pages**
   - 进入仓库 Settings → Pages
   - Source 选择 "GitHub Actions"

2. **环境变量（可选）**
   - 进入仓库 Settings → Secrets and variables → Actions
   - 添加 `VITE_GEMINI_API_KEY`（如果需要）

3. **推送代码**
   ```bash
   git add .
   git commit -m "修复部署配置"
   git push
   ```

4. **等待部署完成**
   - 在 Actions 标签页查看部署进度
   - 部署完成后访问：`https://你的用户名.github.io/zjjyy/`

## 验证修复

部署完成后：

1. **清除浏览器缓存**
   - Windows: `Ctrl + F5`
   - Mac: `Cmd + Shift + R`

2. **检查页面**
   - 应该能看到应用界面
   - 打开控制台，应该看到 "应用启动中..." 和 "应用渲染成功"

3. **检查资源加载**
   - Network 标签页中，所有 JS/CSS 文件应该返回 `200` 状态码

## 如果仍然空白

### 方法 1：检查 base 路径

打开浏览器控制台，运行：
```javascript
console.log('Base URL:', import.meta.env.BASE_URL);
```

- Vercel 应该显示：`/`
- GitHub Pages 应该显示：`/zjjyy/`

如果不对，需要检查环境变量配置。

### 方法 2：手动设置 base 路径

**Vercel:**
在环境变量中添加：
- `VITE_BASE_PATH` = `/`

**GitHub Pages:**
在 `.github/workflows/deploy.yml` 中已设置：
- `VITE_BASE_PATH` = `/zjjyy/`

### 方法 3：检查构建输出

本地测试构建：
```bash
npm install
npm run build
```

检查 `dist` 目录：
- 应该有 `index.html`
- 应该有 `assets` 文件夹（包含 JS/CSS 文件）

如果本地构建成功但部署失败，可能是环境变量或平台配置问题。

## 常见问题

### Q: 为什么两个平台都需要不同的 base 路径？

A: 
- **Vercel**: 部署到根域名，使用 `/`
- **GitHub Pages**: 部署到子路径（仓库名），需要使用 `/仓库名/`

### Q: 如何同时支持两个平台？

A: 代码已自动检测部署平台：
- Vercel: 检测 `VERCEL` 环境变量
- GitHub Pages: 检测 `GITHUB_REPOSITORY` 环境变量
- 也可以通过 `VITE_BASE_PATH` 手动指定

### Q: 构建成功但页面空白？

A: 通常是以下原因：
1. Base 路径配置错误（资源 404）
2. JavaScript 执行错误（查看控制台）
3. 环境变量未配置（API Key 等）

## 获取帮助

如果以上方法都无法解决，请提供：
1. 浏览器控制台的完整错误信息
2. Network 标签页的资源加载状态
3. 构建日志的完整输出

