
export interface Business {
  id: string;
  name: string;
  whatsapp_number: string;
  webhook_verify_token: string;
  created_at: string;
}

export interface Product {
  id: string;
  business_id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  stock_status: 'in_stock' | 'out_of_stock';
}

export interface ChatMessage {
  id: string;
  sender_number: string;
  text: string;
  response: string;
  language: string;
  timestamp: string;
  trace_id: string;
}
