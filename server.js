import express from 'express';
import { routeHandlers } from './routes.js';
import morgan from 'morgan';
const app = express();

app.use(express.json());
app.use(morgan(':method :url :status :res[content-length] - :response-time ms'));

routeHandlers(app);

app.listen(3000);