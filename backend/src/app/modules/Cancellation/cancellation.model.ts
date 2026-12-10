// import { Schema, model } from 'mongoose';
// import { ICancellation } from './cancellation.interface';
// import { USER_ROLE, USER_ROLE_ENUM } from '../user/user.constants';

// const cancellationSchema = new Schema<ICancellation>(
//     {
//         serviceId: {
//             type: Schema.Types.ObjectId,
//             ref: 'Service',
//             required: true,
//         },

//         userId: {
//             type: Schema.Types.ObjectId,
//             ref: 'User',
//             required: true,
//         },

//         cancelledByRole: {
//             type: String,
//             enum: USER_ROLE_ENUM,
//             default: USER_ROLE.CLIENT,
//         },

//         reason: {
//             type: String,
//             default: '',
//         },

//         fare: {
//             type: Number,
//             required: true,
//         },

//         netFare: {
//             type: Number,
//             required: true,
//         },


//         refundAmount: {
//             type: Number,
//             required: true,
//         },

//         refundPercentage: {
//             type: Number,
//             required: true,
//         },

//         refundStatus: {
//             type: String,
//             enum: ['pending', 'processed', 'failed', 'not_applicable'],
//             default: 'pending',
//         },

//         refundTransactionId: {
//             type: String,
//             default: '',
//         },
//     },
//     { timestamps: true }
// );

// cancellationSchema.index({ serviceId: 1 });

// const Cancellation = model<ICancellation>('Cancellation', cancellationSchema);
// export default Cancellation;