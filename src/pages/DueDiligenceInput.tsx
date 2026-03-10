import React from 'react';
import { IframeWrapper } from '@/components/IframeWrapper';
import { externalServiceUrls } from '@/config/externalServices';

const DueDiligenceInput: React.FC = () => {
  return (
    <div className="h-full flex flex-col">
      <div className="mb-4">
        <h1 className="text-xl font-bold text-gray-800">尽调报告录入</h1>
        <p className="text-sm text-gray-500">请在下方界面中完成尽调资料的录入工作</p>
      </div>
      <div className="flex-1 min-h-[600px] bg-white rounded-lg shadow-sm border border-gray-200">
        <IframeWrapper 
          src={externalServiceUrls.dueDiligenceInput} 
          title="尽调报告录入服务"
        />
      </div>
    </div>
  );
};

export default DueDiligenceInput;
