const express = require('express');
const cors = require('cors');
// const mongoose = require('mongoose'); // 稍后会启用

const app = express();
const PORT = process.env.PORT || 3001;

// --- 中间件 ---
app.use(cors());
app.use(express.json());

// --- 数据库连接 (TODO) ---
/*
mongoose.connect('mongodb://mongo:27017/doc-reviewer')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.error('MongoDB connection error:', err));
*/

// --- API 路由 ---

// 健康检查路由
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'API is running' });
});

// TODO: 获取所有文档列表
app.get('/api/documents', (req, res) => {
  // 在这里实现从数据库获取文档列表的逻辑
  res.status(200).json([
    { id: '1', name: 'AI时代高效能工作_完整演讲方案.md', lastModified: '2025-08-22T10:30:00Z' },
    { id: '2', name: '另一个示例文件.txt', lastModified: '2025-08-21T15:00:00Z' },
  ]);
});

// TODO: 获取单个文档及其所有标注
app.get('/api/documents/:id', (req, res) => {
  const { id } = req.params;
  // 在这里实现从数据库获取文档内容和标注的逻辑
  res.status(200).json({
    id,
    name: 'AI时代高效能工作_完整演讲方案.md',
    content: "# 这是一个示例文档\n\n这是文档的第一行。\n\n这是第二行，你可以对**这部分**进行标注。",
    annotations: [
      { id: 'anno1', lineStart: 3, lineEnd: 3, text: '这部分', comment: '这里需要一个更详细的解释。' }
    ]
  });
});

// TODO: 新增标注
app.post('/api/documents/:id/annotations', (req, res) => {
  const { id } = req.params;
  const { lineStart, lineEnd, text, comment } = req.body;
  
  // 在这里实现将新标注保存到数据库的逻辑
  console.log('收到新的标注:', { documentId: id, ...req.body });

  // 返回成功创建的标注（通常会包含数据库生成的ID）
  res.status(201).json({ id: 'anno' + Date.now(), ...req.body });
});


// --- 启动服务器 ---
app.listen(PORT, () => {
  console.log(`🚀 API server is running on http://localhost:${PORT}`);
});
