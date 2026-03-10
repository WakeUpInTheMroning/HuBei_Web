import React from 'react';
import { IframeWrapper } from '@/components/IframeWrapper';
import { externalServiceUrls } from '@/config/externalServices';

const ReportGeneration: React.FC = () => {
  return (
    <div className="h-full flex flex-col">
      <div className="mb-4">
        <h1 className="text-xl font-bold text-gray-800">尽调报告生成</h1>
        <p className="text-sm text-gray-500">基于录入数据生成标准尽调报告</p>
      </div>
      <div className="flex-1 min-h-[600px] bg-white rounded-lg shadow-sm border border-gray-200">
        <IframeWrapper 
          src={externalServiceUrls.reportGeneration} 
          title="尽调报告生成服务"
        />
      </div>
    </div>
  );
};

export default ReportGeneration;
