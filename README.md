# 微信小店数据提取器

专为 **燕知洲文化传媒** 定制的微信小店运营数据提取工具，使用 Google Gemini AI 自动从文本中提取 16 项关键运营指标。

## 功能特性

- 🤖 **AI 智能提取**：使用 Google Gemini AI 自动识别和提取数据
- 📊 **16 项指标**：涵盖商品体验、物流体验、服务体验等全方位指标
- 📋 **多种导出**：支持 Excel 表格、CSV 文件、文本报告等多种格式
- 🎨 **现代化 UI**：简洁美观的用户界面

## 快速开始

### 前置要求

- Node.js 16+ 
- npm 或 yarn

### 安装步骤

1. **安装依赖**
   ```bash
   npm install
   ```

2. **配置 API Key**
   
   在项目根目录创建 `.env` 文件，添加：
   ```
   VITE_GEMINI_API_KEY=你的API密钥
   ```
   
   > 获取 API Key：访问 [Google AI Studio](https://makersuite.google.com/app/apikey)

3. **启动开发服务器**
   ```bash
   npm run dev
   ```
   
   或者直接双击运行 `start-dev.bat`

4. **访问应用**
   
   打开浏览器访问：http://localhost:3000

## 使用方法

1. 在网页上复制所有文字内容（Ctrl+A）
2. 粘贴到数据录入终端
3. 点击"开始提取数据"
4. 查看提取结果，可选择导出格式

## 提取的指标

- 我的体验分
- 商品体验（商品体验、品质退款率、商品好评率）
- 物流体验（24小时及时揽收率、线路配送达标率、物流负向反馈率）
- 服务体验（平均回复时长、不回复率、售后首次操作时长、退款自主完结时长、退货退款自主完结时长、商责纠纷率、售后满意度）

## 技术栈

- **React 19** - UI 框架
- **TypeScript** - 类型安全
- **Vite** - 构建工具
- **Tailwind CSS** - 样式框架
- **Google Gemini AI** - AI 数据提取

## 项目结构

```
提取2/
├── components/          # React 组件
│   ├── ExtractionForm.tsx    # 数据输入表单
│   └── ResultsTable.tsx      # 结果展示表格
├── services/           # 业务服务
│   └── geminiService.ts      # Gemini AI 服务
├── App.tsx             # 主应用组件
├── index.tsx           # 应用入口
├── types.ts            # TypeScript 类型定义
├── constants.ts        # 常量配置
└── vite.config.ts      # Vite 配置
```

## 开发

```bash
# 开发模式
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

## 许可证

专为燕知洲文化传媒定制开发

---

**制作人**：张家园
