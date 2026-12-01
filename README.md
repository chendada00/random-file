# Random Asset Service

一个支持 EdgeOne Pages 和 Vercel 的随机文件重定向服务。

## 项目结构

```text
.
├── api/random.js              # Vercel 函数
├── functions/random.js        # EdgeOne Pages 函数
├── scripts/generate-list.js   # 构建文件清单
├── assets/                    # 放置文件
├── package.json
├── vercel.json
└── edgeone.json
```

## 添加资源

将文件放入 `assets` 下的目录，例如：

```text
assets/
├── a/
│   ├── image.jpg
│   └── document.pdf
└── b/
    └── example.png
```

构建时扫描 `assets` 目录及子目录，生成 `assets/list.json`。所有普通文件都会收录，不限制后缀；清单文件自身不会收录。

## 本地生成清单

需要 Node.js 18 或更高版本：

```bash
npm run build
```

## Vercel 部署

1. 将项目上传到 GitHub。
2. 在 Vercel 导入仓库。
3. Framework Preset 选择 `Other`。
4. Build Command 设置为 `npm run build`。
5. Output Directory 留空。
6. 部署。

接口：

- `/random?dir=a`
- `/api/random?dir=a`（原生函数入口）
- `/random?dir=b`
- `/random?dir=a/sub`（嵌套目录）
- `/random?dir=.`（assets 根目录文件）

## EdgeOne Pages 部署

1. 上传项目至 GitHub。
2. 在 EdgeOne Pages 导入仓库。
3. 构建配置使用仓库中的 `edgeone.json`，或手动设置 Build Command 为 `npm run build`、Output Directory 为 `./`。
4. 部署。

接口：`/random?dir=a`

## Markdown 用法

随机图片：

```markdown
![随机图片](https://你的域名/random?dir=a)
```

随机文件：

```markdown
[随机文件](https://你的域名/random?dir=a)
```

## 注意事项

- 清单在构建时生成，新增或删除文件后需要重新部署。
- `dir` 参数对应 `assets` 中的目录名；嵌套目录使用 `/`，根目录使用 `.`。
- 返回 302 重定向，并使用 `Cache-Control: no-store` 避免随机结果被缓存。
