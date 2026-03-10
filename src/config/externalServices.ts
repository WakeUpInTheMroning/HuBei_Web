// Define the global config type
declare global {
  interface Window {
    APP_CONFIG: {
      externalServiceUrls: {
        dueDiligenceInput: string;
        projectApprovalInput: string;
        reportGeneration: string;
      }
    }
  }
}

// Get the config from window or fallback to default
const getExternalServiceUrls = () => {
  if (window.APP_CONFIG && window.APP_CONFIG.externalServiceUrls) {
    return window.APP_CONFIG.externalServiceUrls;
  }
  return {
    dueDiligenceInput: 'https://cloud.fastgpt.io/chat/share?shareId=xCGYMrrG6zh2eNv96zFQ979Y',
    projectApprovalInput: 'https://cloud.fastgpt.io/chat/share?shareId=xCGYMrrG6zh2eNv96zFQ979Y',
    reportGeneration: 'https://cloud.fastgpt.io/chat/share?shareId=xCGYMrrG6zh2eNv96zFQ979Y'
  };
};

export const externalServiceUrls = getExternalServiceUrls();

// Support runtime updates (in memory for now, could be persisted)
export const updateServiceUrl = (serviceName: string, newUrl: string) => {
  if (externalServiceUrls[serviceName as keyof typeof externalServiceUrls]) {
    (externalServiceUrls as any)[serviceName] = newUrl;
  } else {
    console.warn(`Service ${serviceName} not found in configuration.`);
  }
};
