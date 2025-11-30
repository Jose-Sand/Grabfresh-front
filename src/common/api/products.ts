import { HttpClient } from '../helpers'

function ProductService() {
  const prefix = '/packs'
	return {
		createProduct: (data: any) => {
			return HttpClient.post(`${prefix}`, data)
		},
		findProductTable: (restaurantId: number) => {
			return HttpClient.get(`${prefix}/findTable/${restaurantId}`)
		},
		deleteProduct: (id: number) => {
			return HttpClient.delete(`${prefix}/${id}`)
		},
	}
}

export default ProductService()
