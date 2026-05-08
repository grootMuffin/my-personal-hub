import serverless from '@vendia/serverless-express';
import app from './app.js';

// 缓存 serverless 实例以优化冷启动性能
let serverlessExpressInstance;

export const handler = async (event, context) => {
  if (!serverlessExpressInstance) {
    serverlessExpressInstance = serverless({ app });
  }
  return serverlessExpressInstance(event, context);
};