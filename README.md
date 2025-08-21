# FlowFest 2025 - Vue.js 官网克隆

这是一个基于 Vue.js 2.7、GSAP 和现代 CSS 技术构建的 FlowFest 官网克隆项目。

## 🚀 特性

- **Vue.js 2.7** - 使用最新的 Vue 2.7 版本，支持 Composition API
- **GSAP 动画** - 丰富的滚动动画和交互效果
- **响应式设计** - 完全适配移动端和桌面端
- **模块化组件** - 组件化开发，便于维护和扩展
- **现代 CSS** - 使用 CSS 变量、Grid、Flexbox 等现代技术
- **TypeScript 支持** - 完整的类型支持

## 📁 项目结构

```
src/
├── components/          # Vue 组件
│   ├── Header.vue      # 导航头部
│   ├── HeroSection.vue # 主横幅区域
│   ├── SpeakersSection.vue # 演讲者展示
│   ├── FeaturesSection.vue # 特色介绍
│   ├── FAQSection.vue  # 常见问题
│   └── Footer.vue      # 页脚
├── styles/             # 样式文件
│   ├── variables.css   # CSS 变量定义
│   └── base.css        # 基础样式
├── App.vue             # 主应用组件
├── main.ts             # 应用入口
└── style.css           # 全局样式
```

## 🎨 组件说明

### Header 组件
- 固定定位的导航栏
- 滚动时背景透明度变化
- 响应式移动端菜单
- GSAP 入场动画

### HeroSection 组件
- 渐变背景和浮动装饰元素
- 分层文字动画效果
- 响应式布局
- 滚动指示器

### SpeakersSection 组件
- 演讲者卡片网格布局
- 悬停交互效果
- 主题演讲者特殊样式
- 滚动触发动画

### FeaturesSection 组件
- 特色功能展示
- 社区团队介绍
- 用户评价展示
- 卡片悬停效果

### FAQSection 组件
- 手风琴式问答展开
- GSAP 展开/收起动画
- 联系信息和 CTA
- 响应式设计

### Footer 组件
- 多列信息布局
- 邮件订阅功能
- 社交媒体链接
- 浮动装饰元素

## 🛠️ 开发指南

### 安装依赖

```bash
npm install
# 或
pnpm install
```

### 启动开发服务器

```bash
npm run dev
# 或
pnpm dev
```

### 构建生产版本

```bash
npm run build
# 或
pnpm build
```

### 预览生产版本

```bash
npm run preview
# 或
pnpm preview
```

## 🎭 动画特性

项目使用 GSAP 实现了丰富的动画效果：

- **入场动画**: 页面加载时的元素淡入效果
- **滚动动画**: 基于 ScrollTrigger 的滚动触发动画
- **悬停效果**: 卡片和按钮的交互动画
- **浮动元素**: 背景装饰元素的持续浮动动画
- **页面转场**: 平滑的锚点滚动

## 🎨 样式系统

### CSS 变量
项目使用 CSS 变量系统，便于主题定制：

- 颜色变量：主色调、背景色、文字色
- 间距变量：统一的间距系统
- 字体变量：字体大小和字重
- 阴影变量：统一的阴影效果

### 响应式设计
采用移动优先的响应式设计策略：

- 移动端：< 640px
- 平板端：640px - 1024px
- 桌面端：> 1024px

### 组件样式
每个组件都使用 scoped 样式，避免样式冲突，同时保持良好的可维护性。

## 🔧 技术栈

- **框架**: Vue.js 2.7.16
- **构建工具**: Vite 6.3.5
- **动画库**: GSAP 3.13.0
- **语言**: TypeScript
- **样式**: CSS3 + CSS 变量

## 📱 浏览器支持

- Chrome (推荐)
- Firefox
- Safari
- Edge

## 🤝 贡献指南

1. Fork 项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📄 许可证

此项目仅用于学习和演示目的。

## 🙏 致谢

- 设计灵感来源于 [FlowFest 官网](https://www.flowfest.co.uk/)
- 感谢 Vue.js 和 GSAP 团队提供的优秀工具
