import React from 'react';
import { IframeWrapper } from '@/components/IframeWrapper';
import { externalServiceUrls } from '@/config/externalServices';

const ProjectApprovalInput: React.FC = () => {
  return (
    <div className="h-full flex flex-col">
      <div className="mb-4">
        <h1 className="text-xl font-bold text-gray-800">立项报告录入</h1>
        <p className="text-sm text-gray-500">请在下方界面中完成立项资料的录入工作</p>
      </div>
      <div className="flex-1 min-h-[600px] bg-white rounded-lg shadow-sm border border-gray-200">
        <IframeWrapper 
          src={externalServiceUrls.projectApprovalInput} 
          title="立项报告录入服务"
        />
      </div>
    </div>
  );
};

export default ProjectApprovalInput;
