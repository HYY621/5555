# 清风入画 - 上方画扇雅集报名系统

一个基于React+TypeScript+Tailwind CSS开发的活动报名网站，包含活动展示页面和管理员后台，用于管理报名信息。

## 项目功能

- 活动详情展示：展示画扇雅集活动的时间、地点、内容等信息
- 报名表单：访客可以填写个人信息进行活动报名
- 管理员后台：查看报名统计数据和报名人员信息
- 本地数据存储：使用localStorage保存报名信息

## 技术栈

- React 18+
- TypeScript
- Tailwind CSS
- React Router
- 本地存储(localStorage)

## 安装与使用

### 开发环境

1. 克隆仓库
```bash
git clone <repository-url>
cd fan-painting-event
```

2. 安装依赖
```bash
pnpm install
```

3. 启动开发服务器
```bash
pnpm dev
```

4. 在浏览器中访问 `http://localhost:3000`

### 构建生产版本

```bash
pnpm build
```

构建后的文件将保存在 `dist` 目录中

## 管理员后台

访问 `/admin` 路径进入管理员登录页面，默认密码为：`admin123`

管理员可以查看报名统计数据和所有报名人员的详细信息。

## 部署

可以将构建后的文件部署到任何静态网站托管服务，如：
- GitHub Pages
- Netlify
- Vercel
- 或其他Web服务器

## 项目结构

- `src/pages` - 页面组件
- `src/components` - 可复用组件
- `src/hooks` - 自定义Hooks
- `src/contexts` - React上下文
- `src/mockData` - 模拟数据