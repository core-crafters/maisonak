import { Router } from 'express';
import { userRoutes } from '../modules/user/user.route';
import { authRoutes } from '../modules/auth/auth.route';
import { otpRoutes } from '../modules/otp/otp.routes';
import { notificationRoutes } from '../modules/notifications/notifications.route';
import { SettingRoutes } from '../modules/Setting/setting.route';
import { ChatRoutes } from '../modules/Message/chat.routes';
import { RatingRoutes } from '../modules/Rating/rating.route';
import { adminRoutes } from '../modules/Admin/admin.route';
import { walletRoutes } from '../modules/Finance/Wallet/wallet.route';
import { userApproverRoute } from '../modules/Dashboard/userApproval/userApproval.route';
import { reportRoutes } from '../modules/userReport/report.routes';
import { PaymentRoutes } from '../modules/Finance/Payment/payment.route';
import mollieRoutes from '../modules/Finance/Mollie/mollie.routes';
import { clientRoutes } from '../modules/Client/client.route';
import { guardRoutes } from '../modules/Guard/guard.route';
import { serviceRoutes } from '../modules/Service/service.route';
import { dutyReportRoutes } from '../modules/DutyReport/dutyReport.route';
import { dashboardOverviewRoutes } from '../modules/Dashboard/dashboardOverview/dashboardOverview.route';
import { guardServiceRoutes } from '../modules/guardService/guardService.route';
import { sosRoutes } from '../modules/sos/sos.route';
import { favoriteRoutes } from '../modules/favorite/favorite.route';
import { openAiRoutes } from '../modules/openai/openai.route';
import { blockRoutes } from '../modules/Block/block.route';







const router = Router();

const moduleRoutes = [
  {
    path: '/users',
    route: userRoutes,
  },
  {
    path: '/admin',
    route: adminRoutes,
  },
  {
    path: '/client',
    route: clientRoutes,
  },
  {
    path: '/guard',
    route: guardRoutes,
  },
  {
    path: '/auth',
    route: authRoutes,
  },
  {
    path: '/otp',
    route: otpRoutes,
  },

  {
    path: '/notifications',
    route: notificationRoutes,
  },

  {
    path: '/chat',
    route: ChatRoutes,
  },

  {
    path: '/rating',
    route: RatingRoutes,
  },
  {
    path: '/setting',
    route: SettingRoutes,
  },
  {
    path: '/payment',
    route: PaymentRoutes,
  },
  {
    path: '/mollie',
    route: mollieRoutes,
  },
  {
    path: '/wallet',
    route: walletRoutes,
  },
  {
    path: '/dashboard/user-approval',
    route: userApproverRoute,
  },
  {
    path: '/reports',
    route: reportRoutes,
  },
  {
    path: '/block',
    route: blockRoutes,
  },
  {
    path: '/duty_reports',
    route: dutyReportRoutes,
  },
  {
    path: '/services',
    route: serviceRoutes,
  },
  {
    path: '/dashboard-overview',
    route: dashboardOverviewRoutes,
  },
  {
    path: '/guard-service',
    route: guardServiceRoutes,
  },
  {
    path: '/sos',
    route: sosRoutes,
  },
  {
    path: '/favorite',
    route: favoriteRoutes,
  },
  {
    path: '/openai',
    route: openAiRoutes,
  }

];

moduleRoutes.forEach((route) => router.use(route.path, route.route));

export default router;
