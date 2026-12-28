import mongoose, {type Document, type Model} from 'mongoose';

export interface IContactMessage extends Document {
  name: string;
  email: string;
  subject: string;
  message: string;
  emailDelivered: boolean;
  ipHash?: string;
  createdAt: Date;
  updatedAt: Date;
}

const contactMessageSchema = new mongoose.Schema<IContactMessage>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 160,
    },
    subject: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 160,
    },
    message: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
      maxlength: 2500,
    },
    emailDelivered: {
      type: Boolean,
      default: false,
    },
    ipHash: {
      type: String,
      required: false,
    },
  },
  {
    timestamps: true,
    collection: 'contact_messages',
  }
);

contactMessageSchema.index({createdAt: -1});

export const ContactMessage: Model<IContactMessage> =
  mongoose.models.ContactMessage ??
  mongoose.model<IContactMessage>('ContactMessage', contactMessageSchema);
