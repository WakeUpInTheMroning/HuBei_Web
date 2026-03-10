import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, FileCheck, FileBarChart } from 'lucide-react';

const Home: React.FC = () => {
  const navigate = useNavigate();

  const cards = [
    {
      title: '尽调报告录入',
      description: '录入企业尽职调查相关资料和数据',
      icon: <FileText size={32} className="text-blue-600" />,
      path: '/due-diligence-input',
      color: 'bg-blue-50 border-blue-100 hover:border-blue-300'
    },
    {
      title: '立项报告录入',
      description: '录入项目立项申请及审批资料',
      icon: <FileCheck size={32} className="text-green-600" />,
      path: '/project-approval-input',
      color: 'bg-green-50 border-green-100 hover:border-green-300'
    },
    {
      title: '尽调报告生成',
      description: '基于录入数据自动生成标准尽调报告',
      icon: <FileBarChart size={32} className="text-purple-600" />,
      path: '/report-generation',
      color: 'bg-purple-50 border-purple-100 hover:border-purple-300'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-2">欢迎使用湖北金控业务平台</h1>
      <p className="text-gray-500 mb-8">请选择下方的功能模块开始工作</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <div 
            key={index}
            onClick={() => navigate(card.path)}
            className={`p-6 rounded-xl border ${card.color} cursor-pointer transition-all hover:shadow-md flex flex-col items-center text-center group`}
          >
            <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
              {card.icon}
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">{card.title}</h3>
            <p className="text-sm text-gray-500">{card.description}</p>
          </div>
        ))}
      </div>
      
      <div className="mt-12 bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold mb-4 text-gray-800">系统公告</h2>
        <div className="space-y-3">
          <div className="flex items-start gap-3 pb-3 border-b border-gray-50">
            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded mt-0.5">通知</span>
            <div>
              <p className="text-sm text-gray-800 font-medium">系统功能升级通知</p>
              <p className="text-xs text-gray-500 mt-1">为了提供更好的服务，系统将于本周五晚进行维护升级，请提前保存数据。</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="bg-green-100 text-green-800 text-xs px-2 py-0.5 rounded mt-0.5">更新</span>
            <div>
              <p className="text-sm text-gray-800 font-medium">尽调报告模板更新</p>
              <p className="text-xs text-gray-500 mt-1">新的尽调报告模板已上线，新增了风险评估章节，请知悉。</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
