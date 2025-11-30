import { useCallback, useEffect, useState } from "react"
import RestaurantService from '../../common/api/restaurants';
import { SelectType } from "@/common/types/select.types";

export const useFoodType = () => {
  const [foodTypes, setFoodTypes] = useState<SelectType[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchFoodTypes = useCallback(async () => {
    setLoading(true)
    try {
      const response = await RestaurantService.findAllFoodTypes()
      setFoodTypes(response.data.map((ft:any) => ({label: ft.name, value: ft.id})))
    } catch (error: any) {
      setError(error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchFoodTypes()
  }, [])

  return { foodTypes, loading, error }
}
