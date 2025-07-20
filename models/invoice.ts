interface InvoiceItem {
  productId: string;
  name: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

interface Invoice {
  _id?: string;
    invoiceNumber: string;
  customerId?: string;
  customerName: string;
  customerPhone?: string;
  orderId?: string;
  items: InvoiceItem[];
  discountRate?: number;
  totalAmount: number;
  paymentMethod?: string;
  notes?: string;
  createdAt?: Date;
  updatedAt?: Date;
  userType?: string; // e.g., "admin", "user"
    paymentType?: string;
    currency?: string; // e.g., "USD", "EUR", "IQD"
    userId?: string;
    status?: string; // e.g., "pending", "completed", "cancelled"
    paymentStatus?: string; // e.g., "paid", "unpaid"
    paymentReference?: string; // Reference for payment transactions
    cargoPrice?: number; // Price for cargo or delivery
    paymentId?: string; // ID for the payment transaction
    promoCode?: string; // Promo code applied to the invoice
    deliveryType?: string; // Type of delivery (e.g., "standard", "express")
    invoiceType?: string; // Type of invoice (e.g., "retail", "wholesale")
}

export default Invoice;
