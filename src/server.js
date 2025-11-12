import app from './app.js';
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT || 3010;

app.listen(PORT, () => {
  console.log(`Micro Scraper listening on port ${PORT}`);
});
