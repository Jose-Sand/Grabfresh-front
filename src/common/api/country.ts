
import { HttpClient } from '../helpers'

function CountryService() {
  const prefix = '/country'
	return {
		loadCountries: () => {
			return HttpClient.get(`${prefix}`)
		},
		loadStates: (countryId: number) => {
			return HttpClient.get(`${prefix}/states/${countryId}`)
		},
		loadCities: (stateId: number) => {
			return HttpClient.get(`${prefix}/cities/${stateId}`)
		},
	}
}

export default CountryService()
