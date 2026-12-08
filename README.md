# Jiahe Zhang academic website

这是张佳贺的个人学术主页。Astro 生成静态网页，可直接部署到 GitHub Pages。研究、教育、奖项和论文数据集中维护，页面结构与样式独立。

## 本地预览

需要 Node.js 22.12 或更高版本。部署流程使用 Node.js 24。

```sh
npm ci
npm run dev
```

打开终端显示的本地地址。执行 `npm run build` 构建到 `dist/`，用 `npm run preview` 预览构建结果。

## 更新内容

| 文件 | 用途 |
| --- | --- |
| `src/data/profile.ts` | 自我介绍、学术链接、研究方向、教育与荣誉 |
| `src/data/publications.ts` | 论文标题、作者、年份、期刊或会议、DOI 与精选顺序 |
| `src/styles/global.css` | 布局、字体、配色和响应式样式 |

增加论文时，在论文数据中新增一条记录。用一对竖线包住自己的署名，例如 `|Jiahe Zhang|`，页面会自动加粗并添加下划线。作者名后加 `#` 表示同等贡献，加 `*` 表示通讯作者。设置 `selectedOrder` 可在首页展示，数字越小越靠前。优先填 `doi`，也可用 `url` 填出版社页面或会议记录。缺少这两个字段时，条目会提供 Google Scholar 标题检索入口。

## GitHub Pages

1. 用 **handsomeZJH** 登录 GitHub，新建或选择网站仓库。要使用根域名 `https://handsomezjh.github.io/`，仓库应命名为 `handsomezjh.github.io`。普通项目仓库则部署到 `/<仓库名>/`，构建会根据 GitHub Actions 的仓库信息生成对应路径。
2. 在仓库的 **Settings → Pages → Build and deployment → Source** 中选 **GitHub Actions**。
3. 把此项目源码推到仓库的 `main` 分支。`.github/workflows/pages.yml` 会构建并部署，发布地址显示在 Actions 的部署任务中。也可从 Actions 手动触发。

## 内容来源

教育、科研经历和荣誉根据 2025 年 CV 的指定内容整理。英文奖项名称是工作译名。论文以个人 Google Scholar 记录为基础，有 DOI 的条目指向出版物。

教育条目的校徽来自[清华大学视觉形象识别](https://vi.tsinghua.edu.cn/gk/xxbz/xh.htm)和[武汉大学标识页](https://www.whu.edu.cn/xxgk/wdbs.htm)。
