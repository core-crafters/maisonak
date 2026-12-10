export const NOTIFICATION_TYPE = {
  REMOVE_FROM_TEAM: 'remove_from_team',
  BOOKING_CANCEL: 'booking_cancel',
  NEW_JOB_REQ: 'new_job_req',
  JOB_MARKED_AS_COMPLETE: 'job_marked_as_complete',
  PAYMENT_RECEIVED: 'payment_received',
  PAYMENT_REJECTED: 'payment_rejected',
  ACCOUNT_WARNING: 'account_warning',
  REPORT_RECEIVED: 'report_received',
  NEW_MESSAGE: 'new_message',
} as const;

export type NOTIFICATION_INTERFACE =typeof NOTIFICATION_TYPE[keyof typeof NOTIFICATION_TYPE];

export const NOTIFICATION_ENUM = Object.values(NOTIFICATION_TYPE);

