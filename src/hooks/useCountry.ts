import { useCallback, useEffect, useState } from "react";
import CountryService from '../common/api/country';
import { SelectType } from "@/common/types/select.types";

const useCountry = (defaultCountry?: number, defaultCity?: number) => {
  const [countries, setCountries] = useState<SelectType[]>([]);
  const [selectedCountry, setSelectedCountry] = useState<number | null>(null);
  const [states, setStates] = useState<SelectType[]>([]);
  const [selectedState, setSelectedState] = useState<number | null>(null);
  const [cities, setCities] = useState<SelectType[]>([]);
  const [selectedCity, setSelectedCity] = useState<number | null>(null);



  const loadCountries = useCallback(async ()=>{
    const countriesRes = await CountryService.loadCountries();
    setCountries(countriesRes.data.map((country: any)=>({
      value: country.id,
      label: country.name
    })));
  }, [])
  const loadStates = useCallback(async (countryId: number)=>{
    const statesRes = await CountryService.loadStates(countryId);
    setStates(statesRes.data.map((state: any)=>({
      value: state.id,
      label: state.name
    })));
  }, [])
  const loadCities = useCallback(async (stateId: number)=>{
    const citiesRes = await CountryService.loadCities(stateId);
    setCities(citiesRes.data.map((city: any)=>({
      value: city.id,
      label: city.name
    })));
  }, [])

  const handleCountryChange = (val: unknown) => {
    const country = val as SelectType;
    if(country?.value){
      setSelectedCountry(country.value || null);
      loadStates(country.value);
    } else {
      //restore country
      setSelectedCountry(null);
    }
    //restore cities and states
    setStates([]);
    setSelectedState(null);
    setCities([]);
    setSelectedCity(null);
  }

  const handleStateChange = (val: unknown) => {
    const state = val as SelectType;
    if(state?.value){
      setSelectedState(state.value);
      loadCities(state.value);
    } else {
      //restore states
      setSelectedState(null);
      setSelectedCity(null);
    }
    //restore cities
    setCities([]);
    setSelectedCity(null);
  }

  const handleCityChange = (val: unknown) => {
    const city = val as SelectType;
    setSelectedCity(city?.value || null);
  }

  useEffect(()=>{
    loadCountries();
  }, [])

  useEffect(()=>{
    if(defaultCountry && countries.length > 0){
      const country = countries.find((country: SelectType)=>country.value === defaultCountry);
      if(!country) return;
      setSelectedCountry(country.value);
      loadStates(defaultCountry);
    }
  }, [countries, defaultCountry])

  useEffect(()=>{
    if(defaultCity && states.length >0){
      const city = cities.find((city: SelectType)=>city.value === defaultCity);
      if(!city) return;
      setSelectedCity(city.value);

    }
  }, [defaultCity, states])

  return {
    countries,
    selectedCountry,
    loadCountries,
    handleCountryChange,
    states,
    selectedState,
    loadStates,
    handleStateChange,
    cities,
    selectedCity,
    loadCities,
    handleCityChange,
  }
}

export default useCountry;
