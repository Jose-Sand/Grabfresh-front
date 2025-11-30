

export type RestaurantTable = {
  id: number
  name: string;
  nit: string;
  foodType: string;
}

export type RestaurantHeadquarter = {
  id: number
  address: string
  phone: string
  managerName: string
  balance: number
  isActive: boolean
  commission: number
  city: string
}

export type ProductTable = {
  id: number;
  name: string;
}

export type ProductDataType = {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string;
  name: string;
  description: string;
  urlImage: string;
}
