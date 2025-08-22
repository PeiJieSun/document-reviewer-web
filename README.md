# Document Reviewer - Web Service

这是一个基于Web的文档审阅工具，允许用户随时随地通过浏览器对文档进行标注。项目采用现代化的技术栈，并通过Docker进行容器化，实现一键启动开发环境。

**版本：** v1.0.0 (Initial Framework) | **日期：** 2025年8月22日

---

## 🚀 技术栈

-   **前端**: [Next.js](https://nextjs.org/) (React) + [Tailwind CSS](https://tailwindcss.com/)
-   **后端**: [Node.js](https://nodejs.org/) + [Express.js](https://expressjs.com/)
-   **数据库**: [MongoDB](https://www.mongodb.com/)
-   **容器化**: [Docker](https://www.docker.com/)

---

## 📂 项目结构

```
.
├── api-server/         # 后端 Express.js 服务
│   ├── src/index.js
│   ├── Dockerfile
│   └── package.json
├── web-frontend/       # 前端 Next.js 应用
│   ├── src/
│   ├── Dockerfile
│   └── package.json
└── docker-compose.yml  # Docker编排文件
```

---

## 🛠️ 如何开始 (开发环境)

**前提条件:**
-   你需要在你的电脑上安装 [Docker](https://www.docker.com/products/docker-desktop/)。

**一键启动:**

1.  打开你的终端。
2.  进入项目根目录 (`document-reviewer-web`)。
3.  运行以下命令：

    ```bash
    docker-compose up --build
    ```

4.  等待所有服务（数据库、API、前端）启动完成。
5.  启动成功后，你可以：
    -   访问前端应用: [http://localhost:3000](http://localhost:3000)
    -   访问后端API健康检查: [http://localhost:3001/api/health](http://localhost:3001/api/health)

**停止服务:**
-   在终端中按下 `Ctrl + C` 即可停止所有服务。

---

## 📝 下一步开发计划

这个框架已经为你搭建好了基础。接下来的开发可以聚焦于：

### 后端 (api-server)
1.  **连接数据库**: 取消 `src/index.js` 中数据库连接代码的注释。
2.  **定义数据模型 (Schema)**: 使用 Mongoose 为 `Document` 和 `Annotation` 定义数据模型。
3.  **实现API逻辑**:
    -   `GET /api/documents`: 从 MongoDB 中查询并返回文档列表。
    -   `GET /api/documents/:id`: 获取特定文档的内容和所有关联的标注。
    -   `POST /api/documents/:id/annotations`: 创建一个新的标注并保存到数据库。
4.  **文件上传**: 添加一个新的API端点用于上传 `.md` 或 `.txt` 文件。

### 前端 (web-frontend)
1.  **API集成**:
    -   使用 `fetch` 或 `axios` 从后端API获取数据，替代页面中的静态假数据。
    -   实现文件列表的动态渲染。
    -   实现文档内容和标注的动态渲染。
2.  **状态管理**: 使用 React Hooks (`useState`, `useEffect`) 或状态管理库 (Zustand, Redux) 来管理应用状态（如当前选中的文件）。
3.  **标注交互**:
    -   实现选中文本的功能。
    -   选中文本后，弹出一个表单或侧边栏让用户输入标注内容。
    -   点击“保存标注”后，将数据发送到后端API。

