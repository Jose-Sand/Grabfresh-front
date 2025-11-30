import { HttpClient } from '../helpers'

function RestaurantService() {
  const prefix = '/restaurants'
	return {
		findRestaurantById: (id: number) => {
			return HttpClient.get(`${prefix}/${id}`)
		},
    findRestaurantHeadquartersToTable: (id: number) => {
      return HttpClient.get(`${prefix}/findTable/${id}`)
    },
		findAllFoodTypes: () => {
			return HttpClient.get(`${prefix}/findAll/foodTypes`)
		},
		updateRestaurant: (id: number, data: any) => {
			const config = { headers: { 'Content-Type': 'multipart/form-data' } };
			return HttpClient.patch(`${prefix}/${id}`, data, config)
		},
		updateRestaurantHeadquarter: (id: number, data: any) => {
			return HttpClient.patch(`${prefix}/headquarters/${id}`, data)
		}
	}
}

export default RestaurantService()
