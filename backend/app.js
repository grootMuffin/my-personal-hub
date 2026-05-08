import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

const app = express();
app.use(cors());
app.use(express.json());

// S3 客户端配置（Lambda 环境会自动读取角色权限，本地读取 .env）
const s3Client = new S3Client({ region: process.env.AWS_REGION || "ap-northeast-1" });
const upload = multer({ storage: multer.memoryStorage() });

// 路由：获取成就列表
app.get('/api/activities', (req, res) => {
  res.json([
    {
      id: 1,
      title: 'JAMSTEC 横須賀本部一般公開',
      date: '2026-05-16',
      tags: ['Marine', 'Tech'],
      image: `https://${process.env.S3_BUCKET_NAME}.s3.amazonaws.com/uploads/sample.jpg`,
      description: '在横滨本部考察海洋科技。'
    }
  ]);
});

// 路由：图片上传到 S3
app.post('/api/upload', upload.single('image'), async (req, res) => {
  if (!req.file) return res.status(400).send('No file uploaded.');

  const fileName = `uploads/${Date.now()}-${req.file.originalname}`;
  
  try {
    await s3Client.send(new PutObjectCommand({
      Bucket: process.env.S3_BUCKET_NAME,
      Key: fileName,
      Body: req.file.buffer,
      ContentType: req.file.mimetype,
    }));

    const imageUrl = `https://${process.env.S3_BUCKET_NAME}.s3.amazonaws.com/${fileName}`;
    res.json({ url: imageUrl });
  } catch (err) {
    console.error("S3 Upload Error:", err);
    res.status(500).json({ error: "Upload failed" });
  }
});

export default app;