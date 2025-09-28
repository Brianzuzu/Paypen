const express = require('express');
const mongoose = require('mongoose');
const multer = require('multer');
const { GridFsStorage } = require('multer-gridfs-storage');
const Grid = require('gridfs-stream');
const dotenv = require('dotenv');
const cors = require('cors');
const app = express();

dotenv.config();
app.use(cors());
app.use(express.json());

// MongoDB URI from .env
const mongoURI = process.env.MONGO_URI;

// Create connection
const conn = mongoose.createConnection(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

let gfs;

// Init gfs when DB connection opens
conn.once('open', () => {
  gfs = Grid(conn.db, mongoose.mongo);
  gfs.collection('uploads');
  console.log('✅ GridFS initialized');
});

// Set up GridFS storage engine for multer
const storage = new GridFsStorage({
  url: mongoURI,
  file: (req, file) => {
    return {
      filename: `${Date.now()}-${file.originalname}`,
      bucketName: 'uploads', // Collection will be 'uploads.files' and 'uploads.chunks'
    };
  },
});
const upload = multer({ storage });
// 📥 Rouapp.post('/upload', (req, res) => {
  upload.single('file')(req, res, function (err) {
    if (err) {
      console.error('Multer upload error:', err);
      return res.status(500).json({ error: 'File upload failed' });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    res.status(200).json({ file: req.file });
  });

app.get('/file/:filename', async (req, res) => {
  try {
    const file = await gfs.files.findOne({ filename: req.params.filename });

    if (!file) {
      return res.status(404).json({ error: 'File not found' });
    }

    const readstream = gfs.createReadStream(file.filename);
    res.set('Content-Type', file.contentType); // Optional: set content type
    readstream.pipe(res);
  } catch (err) {
    console.error('File retrieval error:', err);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server started on port ${PORT}`));
