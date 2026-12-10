export const SERVICE_STATUS = {
    PENDING: 'pending',
    TO_CONFIRM: 'to_confirm',
    PAYMENT: 'payment',
    START: 'start',
    COMPLETE: 'complete',
    CANCEL: 'cancel',
} as const;

export type SERVICE_STATUS_INTERFACE =
    typeof SERVICE_STATUS[keyof typeof SERVICE_STATUS];

export const SERVICE_STATUS_ENUM = Object.values(SERVICE_STATUS);