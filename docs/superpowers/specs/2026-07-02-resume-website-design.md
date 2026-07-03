# 枫某人 · 个人简历网站 — 设计规格

## 概述

PC 端单页滚动简历网站，暗色科技感（Deep Space 风格），React + Vite + Tailwind CSS + Framer Motion + Lucide Icons。

- **用户**: 枫某人，山西农业大学毕业生
- **主板心**: 1700px (max-w-[1700px])
- **预览版**: 框架 + 示例数据，真实内容可后续替换

## 视觉设计

| 属性 | 值 |
|------|-----|
| 底色 | `#0a0e17` → `#0d1b2a` → `#0a1628` 渐变 |
| 点缀色 | `#00b4d8`（冰蓝）、`#0077b6`（深蓝） |
| 文字主色 | `#e0e0e0` |
| 文字次色 | `#8899aa` |
| 圆角 | 12-16px（卡片），pill（按钮） |
| 字体 | Geist Sans + Geist Mono |
| 动效强度 | 3-4（克制），滚动渐显 + hover 微交互 |

## 页面结构

1. **Hero** — 全屏，CSS 粒子星空背景 + 暗色遮罩，大标题 + 副标题 + 导航 + 联系按钮
2. **个人介绍** — 大卡片，左侧头像 + 右侧简介 + 联系方式
3. **精选项目** — 2 张横向大卡片展示家教经历，交错布局
4. **个人优势** — Bento Grid，每格能力标签 + 图标
5. **底部联系方式** — 整屏收尾，大号联系方式 + 引导语

## 组件架构

```
src/App.jsx                       # 主容器，导航 + 所有 section
src/components/Navbar.jsx          # 固定导航，滚动后毛玻璃
src/components/Hero.jsx            # 全屏 Hero，Canvas 粒子背景
src/components/AboutCard.jsx       # 个人介绍大卡片
src/components/Projects.jsx        # 精选项目容器
src/components/ProjectCard.jsx     # 单张项目卡片
src/components/Strengths.jsx       # 个人优势 Bento Grid
src/components/ContactFooter.jsx   # 底部整屏联系方式
src/data/profile.js               # 示例数据
```

## 动效清单

- Canvas 粒子持续漂浮（Hero 背景）
- Hero 文字入场渐显 + y 位移
- 滚动渐显包装组件（ScrollReveal）
- 卡片 hover: scale(1.02) + 冰蓝微光边框
- 导航栏滚动后 backdrop-blur
- Bento 格 hover 背景微亮 + 图标变色

## 数据占位

- 姓名: 枫某人
- 电话: 18888888888
- 其他信息: 示例数据（可替换）

## 约束

- PC 端优先，不做移动端适配（后续可加）
- 所有样式用 Tailwind CSS 类名
- 组件完整可运行，无缺失引用
