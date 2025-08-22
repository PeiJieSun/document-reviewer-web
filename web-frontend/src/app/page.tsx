import { FileText, MessageSquare, List } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      {/* Sidebar: File List */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <h1 className="text-xl font-bold text-gray-800">文档列表</h1>
          <p className="text-sm text-gray-500">Document Reviewer</p>
        </div>
        <nav className="flex-1 p-2 space-y-1">
          {/* TODO: Dynamically render file list from API */}
          <a href="#" className="flex items-center px-3 py-2 text-gray-700 bg-gray-200 rounded-md">
            <FileText className="w-5 h-5 mr-3 text-blue-600" />
            <span className="font-semibold">AI时代高效能工作...</span>
          </a>
          <a href="#" className="flex items-center px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-md">
            <FileText className="w-5 h-5 mr-3 text-gray-400" />
            <span>另一个示例文件.txt</span>
          </a>
        </nav>
        <div className="p-4 border-t border-gray-200">
           {/* Can add a user profile or settings link here */}
        </div>
      </aside>

      {/* Main Content: Document Viewer */}
      <main className="flex-1 flex flex-col">
        <header className="bg-white p-4 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-lg font-semibold text-gray-800">AI时代高效能工作_完整演讲方案.md</h2>
          {/* TODO: Add action buttons like "Save", "Export" */}
          <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
            保存更改
          </button>
        </header>
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="prose max-w-none bg-white p-8 rounded-lg shadow-sm">
            {/* TODO: Render actual document content here */}
            <h1>这是一个示例文档</h1>
            <p>这是文档的第一行。</p>
            <p>这是第二行，你可以对<span className="bg-yellow-200 px-1 rounded cursor-pointer">这部分</span>进行标注。</p>
            {/* More content... */}
          </div>
        </div>
      </main>
      
      {/* Right Panel: Annotations */}
      <aside className="w-80 bg-gray-50 border-l border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-800">标注</h2>
          <p className="text-sm text-gray-500">Annotations</p>
        </div>
        <div className="flex-1 p-4 space-y-4 overflow-y-auto">
          {/* TODO: Dynamically render annotations for the selected document */}
          <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-200">
            <blockquote className="border-l-4 border-yellow-400 pl-3 mb-2">
              <p className="text-sm text-gray-600 italic">"这部分"</p>
            </blockquote>
            <p className="text-gray-800">这里需要一个更详细的解释。</p>
            <p className="text-xs text-gray-400 mt-2">Line 3</p>
          </div>
          {/* More annotations... */}
        </div>
        <div className="p-4 border-t border-gray-200">
          {/* TODO: Add form to create new annotations */}
          <button className="w-full py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition">
            添加新标注
          </button>
        </div>
      </aside>
    </div>
  );
}
