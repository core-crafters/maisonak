export interface IPaymentCreatePayload {
  bookingId: string;      // Booking ID for which payment is being made
  amount: number;         // Payment amount in EUR
  description: string;    // Description for the payment
  redirectUrl: string;    // URL to redirect client after payment
}

export interface IPaymentResponse {
  paymentId: string;      // Mollie payment ID
  paymentUrl: string;     // Checkout link client can open
}


import { Document, Types } from 'mongoose';

export interface IOrganizationPayment extends Document {
  userId: Types.ObjectId;
  paymentId: string;
  amount: number;
  status: 'pending' | 'paid';
  createdAt: Date;
  updatedAt: Date;
}