import cookieParser from 'cookie-parser';
import cors from 'cors';
import express, { Application, NextFunction, Request, Response } from 'express';
import router from './app/routes';
import globalErrorHandler from './app/middleware/globalErrorhandler';
import notFound from './app/middleware/notfound';
import config from './app/config';
import helmet from 'helmet';
import mongoSanitize from 'express-mongo-sanitize';
import logger from './app/utils/logger';
import './jobs/upcomingToStart.job';
import paymentService from './app/modules/Finance/Payment/payment.service';
import { serverHomePage } from './app/utils/serverHomePage';

const app: Application = express();


// -------------------------
// Static Files Middleware
// -------------------------
app.get('/.well-known/apple-app-site-association', (_req: Request, res: Response) => {
  res.type('application/json').sendFile(
    'public/.well-known/apple-app-site-association',
    { root: process.cwd() },
  );
});
app.use(express.static('public'));
app.use(
  '/public',
  express.static('public', {
    setHeaders: (res) => {
      res.setHeader('Access-Control-Allow-Origin', '*'); // or set specific domains
    },
  })
);

// -------------------------
// Body & Cookie Parsers
// -------------------------
app.use(express.json());

app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// -------------------------
// CORS Configuration
// -------------------------
const allowedOrigins = (config.CLIENT_CORS_ORIGIN || "").split(",").map(o => o.trim());

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true); // allow non-browser clients
      if (allowedOrigins.includes("*") || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('CORS policy violation'));
      }
    },
    credentials: true,
    optionsSuccessStatus: 200,
  })
);

// -------------------------
// Security Middlewares
// -------------------------
app.use(
  helmet({
    contentSecurityPolicy: false, // configure CSP if needed
  })
);

app.use(
  mongoSanitize({
    replaceWith: '_', // replaces $ and . in keys
  })
);

// -------------------------
// Logging Middleware
// -------------------------
app.use((req: Request, res: Response, next: NextFunction) => {
  res.on('finish', () => {
    logger.info(`${req.method} ${req.originalUrl} ${res.statusCode}`);
  });
  next();
});

// -------------------------
// Routes Middleware
// -------------------------
app.post('/api/v1/payment/webhook', async (req, res) => {
  const paymentId = req.body.id;
  console.log('All payment data received:', req.body);

  if (!paymentId) {
    return res.status(400).json({ success: false, message: 'No payment ID provided' });
  }

  try {
    const updatedPayment = await paymentService.webhookForConfirmation(paymentId);

    return res.status(200).json({
      success: true,
      message: 'Payment processed successfully',
      data: updatedPayment,
    });
  } catch (error: any) {
    console.error('Webhook error caught:', error.message);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Something went wrong while processing the payment',
    });
  }
});
app.post('/api/v1/organization-payment/webhook', async (req, res) => {
  const paymentId = req.body.id;
  console.log('All payment data received:', req.body);

  if (!paymentId) {
    return res.status(400).json({ success: false, message: 'No payment ID provided' });
  }

  try {
    const updatedPayment = await paymentService.webhookForOrganizationConfirmation(paymentId);

    return res.status(200).json({
      success: true,
      message: 'Payment processed successfully',
      data: updatedPayment,
    });
  } catch (error: any) {
    console.error('Webhook error caught:', error.message);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Something went wrong while processing the payment',
    });
  }
});
app.get('/', (_req: Request, res: Response) => {
  const projectName = "Maisonak.";
  res.send(serverHomePage(projectName));
});
app.use('/api/v1', router);

// -------------------------
// Logout Route
// -------------------------
app.get('/logout', (req: Request, res: Response) => {
  res.clearCookie('loggedIn');
  return res.redirect('/');
});

// -------------------------
// Global Error Handling
// -------------------------
app.use(globalErrorHandler);
app.use(notFound);

export default app;
