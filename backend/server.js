import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import 'dotenv/config'; // 自动加载 .env 文件中的 AWS 密钥

const app = express();
const port = 8080;

app.use(cors());
app.use(express.json());

// 配置 S3 客户端
const s3Client = new S3Client({
    region: process.env.AWS_REGION || "ap-northeast-1",
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    }
});

const upload = multer({ storage: multer.memoryStorage() });

// 接口：获取成就列表
app.get('/api/activities', (req, res) => {
    res.json([
        {
            title: 'JAMSTEC 横須賀本部施設一般公開 2026',
            date: '2026-05-16',
            location: 'JAMSTEC 横須賀本部',
            tags: ['Event', 'Marine', 'Technology'],
            image: 'http://localhost:8080/uploads/test.jpg', // 暂时占位
            description: '海洋科学技術の最前線を視察。'
        }
    ]);
});

// 接口：上传图片到 S3
app.post('/api/upload', upload.single('image'), async (req, res) => {
    if (!req.file) return res.status(400).send('No file uploaded.');

    const fileName = `uploads/${Date.now()}-${req.file.originalname}`;
    
    const command = new PutObjectCommand({
        Bucket: process.env.S3_BUCKET_NAME,
        Key: fileName,
        Body: req.file.buffer,
        ContentType: req.file.mimetype,
    });

    try {
        await s3Client.send(command);
        // 注意：如果你配置了 CloudFront，这里应该返回 CDN 地址
        const imageUrl = `https://${process.env.S3_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${fileName}`;
        res.json({ url: imageUrl });
    } catch (err) {
        console.error("S3 Error:", err);
        res.status(500).json({ error: "Upload failed" });
    }
});

app.listen(port, () => {
    console.log(`✅ Backend listening at http://localhost:${port}`);
});