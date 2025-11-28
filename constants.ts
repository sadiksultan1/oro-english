import { Course, PaymentMethod } from './types';

export const COURSES: Course[] = [
  {
    id: 'c1',
    title: 'Beginner English Mastery',
    description: 'Start from scratch. Learn basic grammar, vocabulary, and daily conversation skills.',
    level: 'Beginner',
    price: 49.99,
    duration: '10 Hours',
    image: 'https://picsum.photos/seed/english1/800/600',
  },
  {
    id: 'c2',
    title: 'Intermediate Conversation',
    description: 'Boost your confidence. Focus on fluency, pronunciation, and complex sentence structures.',
    level: 'Intermediate',
    price: 79.99,
    duration: '15 Hours',
    image: 'https://picsum.photos/seed/english2/800/600',
  },
  {
    id: 'c3',
    title: 'Business English Professional',
    description: 'Master the language of business. Email writing, negotiations, and presentation skills.',
    level: 'Advanced',
    price: 99.99,
    duration: '12 Hours',
    image: 'https://picsum.photos/seed/english3/800/600',
  },
  {
    id: 'c4',
    title: 'IELTS Preparation',
    description: 'Complete guide to scoring band 7+ in IELTS. Covers Listening, Reading, Writing, and Speaking.',
    level: 'Advanced',
    price: 120.00,
    duration: '20 Hours',
    image: 'https://picsum.photos/seed/english4/800/600',
  },
];

export const PAYMENT_INSTRUCTIONS: Record<PaymentMethod, string> = {
  [PaymentMethod.VODAFONE_CASH]: "Send the total amount to 010-XXXX-XXXX. Keep the transaction SMS as proof.",
  [PaymentMethod.PAYPAL]: "Send payment to pay@learnenglish.academy. Note your Order ID.",
  [PaymentMethod.BANK_TRANSFER]: "Bank: CIB Egypt | Account: 1234567890 | SWIFT: CIBEGCAI",
  [PaymentMethod.CASH]: "Visit our center at 123 Education St, Cairo to pay in person."
};
