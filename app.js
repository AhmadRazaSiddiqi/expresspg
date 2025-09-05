import 'dotenv/config';
import e from 'express';
import { main } from './services/dbService.js';
const app = e();
main();
app.get('/', (_, res) => {
  res.send('Server is Working');
});
app.listen(3000, () => console.log('Server Is Running'));
