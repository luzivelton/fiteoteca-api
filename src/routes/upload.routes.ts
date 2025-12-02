import { Router } from 'express';
import { PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { s3Client } from '../lib/s3Client';

const router = Router();

router.post('/sign', async (req, res) => {
  const { filename, filetype } = req.body;

  if (!filename || !filetype) {
    return res.status(400).json({ error: 'filename e filetype obrigatórios' });
  }

  const cleanFileName = filename.replace(/\s+/g, '-');
  const key = `covers/${Date.now()}-${cleanFileName}`;

  const command = new PutObjectCommand({
    Bucket: process.env.S3_BUCKET!,
    Key: key,
    ContentType: filetype,
  });

  try {
    const signedUrl = await getSignedUrl(s3Client, command, { expiresIn: 300 });

    const region = process.env.AWS_REGION || 'us-east-1';
    const publicUrl = `https://${process.env.S3_BUCKET}.s3.${region}.amazonaws.com/${key}`;

    res.json({ signedUrl, publicUrl });
  } catch (err) {
    console.error('Erro S3:', err);
    res.status(500).json({ error: 'Falha ao gerar URL assinada' });
  }
});

export default router;