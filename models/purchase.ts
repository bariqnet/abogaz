 
export interface Purchase {
  _id?: String; // Optional if coming from DB

  productId: String;
  quantity: number;
  unitCost: number;
  totalCost?: number;
  supplierId?:String;
  invoiceId?:String;
  purchaseDate?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}
