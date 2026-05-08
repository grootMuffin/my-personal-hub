// backend/lambda.js
import serverless from '@vendia/serverless-express';
import app from './app.js'; // 建议把 express 的逻辑从 server.js 抽离到 app.js

export const handler = serverless({ app });