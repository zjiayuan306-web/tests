# GitHub Pages 部署指南

## 问题：空白页面

如果部署后显示空白页面，通常是因为 **base 路径配置不正确**。

## 解决方案

### 方法一：使用 GitHub Actions（推荐）

1. **启用 GitHub Pages**
   - 进入仓库 Settings → Pages
   - Source 选择 "GitHub Actions"

2. **配置环境变量（可选）**
   - 进入仓库 Settings → Secrets and variables → Actions
   - 添加 `VITE_GEMINI_API_KEY`（如果需要）

3. **推送代码**
   ```bash
   git add .
   git commit -m "配置 GitHub Pages 部署"
   git push
   ```

4. **等待部署完成**
   - 在仓库的 Actions 标签页查看部署进度
   - 部署成功后访问：`https://你的用户名.github.io/zjjyy/`

### 方法二：手动部署

1. **构建项目**
   ```bash
   npm install
   npm run build
   ```

2. **配置 base 路径**
   
   如果仓库名是 `zjjyy`，在 `vite.config.ts` 中确保：
   ```typescript
   base: '/zjjyy/'
   ```
   
   如果部署到根域名（`username.github.io`），使用：
   ```typescript
   base: '/'
   ```

3. **部署 dist 目录**
   - 进入仓库 Settings → Pages
   - Source 选择 "Deploy from a branch"
   - Branch 选择 `gh-pages`，文件夹选择 `/ (root)`
   - 或者手动将 `dist` 目录内容推送到 `gh-pages` 分支

## 重要提示

1. **Base 路径必须匹配仓库名**
   - 仓库名：`zjjyy` → base: `/zjjyy/`
   - 仓库名：`username.github.io` → base: `/`

2. **检查浏览器控制台**
   - 按 F12 打开开发者工具
   - 查看 Console 和 Network 标签页的错误信息
   - 常见错误：404 找不到 JS/CSS 文件（base 路径问题）

3. **清除浏览器缓存**
   - 部署后可能需要强制刷新（Ctrl+F5）

## 验证部署

部署成功后，应该能看到：
- 页面正常加载
- 所有资源（JS、CSS）正确加载
- 应用功能正常

如果仍有问题，请检查：
1. 浏览器控制台的错误信息
2. Network 标签页的资源加载状态
3. GitHub Actions 的构建日志

