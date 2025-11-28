export interface Course {
  id: string;
  title: string;
  description: string;
  level: string;
  price: number;
  duration: string;
  image: string;
}

export enum PaymentMethod {
  VODAFONE_CASH = 'Vodafone Cash',
  PAYPAL = 'PayPal',
  BANK_TRANSFER = 'Bank Transfer',
  CASH = 'Cash'
}

export interface PaymentFormData {
  fullName: string;
  email: string;
  phone: string;
  selectedCourseId: string;
  method: PaymentMethod;
}
