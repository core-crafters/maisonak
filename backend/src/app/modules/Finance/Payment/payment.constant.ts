export const PAYMENT_TYPE = {
  SERVICE_PAYMENT: 'service_payment',
  GUARD_EARNING: 'guard_earning',
  CLIENT_RETURN_AMOUNT: 'client_return_amount',
} as const;

export type PAYMENT_TYPE_INTERFACE =
  typeof PAYMENT_TYPE[keyof typeof PAYMENT_TYPE];

export const PAYMENT_TYPE_ENUM = Object.values(PAYMENT_TYPE);