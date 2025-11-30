
import useCountry from '@/hooks/useCountry'
import Select from 'react-select'
import { Form } from 'react-bootstrap';
import React, { useEffect } from 'react';
const selectStyles = {
  menuPortal: (base: any) => ({ ...base, zIndex: 100000 }),
  menu: (provided: any) => ({ ...provided, zIndex: "10001 !important", position: "absolute" })
}
interface CustomCityPickerProps {
  setFieldValue: (value: number | null) => void,
  defaultCountry?: number,
  defaultCity?: number,
}
const CustomCityPicker: React.FC<CustomCityPickerProps> = ({ defaultCountry, setFieldValue, defaultCity }) => {
  const {
    countries,
    handleCountryChange,
    selectedCountry,
    states,
    handleStateChange,
    selectedState,
    cities,
    handleCityChange,
    selectedCity,
  } = useCountry(defaultCountry, defaultCity || undefined);

  useEffect(()=>{
    setFieldValue(selectedCity);
  }, [selectedCity])
  return (
    <>
      {
        !defaultCountry && (
          <Form.Group className="mb-3">
            <Form.Label htmlFor="name">
              {' '}
              País
            </Form.Label>
            <Select
              isClearable
              className="select2 z-3"
              options={countries}
              onChange={handleCountryChange}
              styles={selectStyles}
              menuPortalTarget={document.body}
              value={countries.find((country) => country.value === selectedCountry) || null}
            />
          </Form.Group>
        )
      }
      <Form.Group  className="mb-3">
        <Form.Label htmlFor="name">
          {' '}
          Estado
        </Form.Label>
        <Select
          isClearable
          className="select2 z-3"
          options={states}
          onChange={handleStateChange}
          styles={selectStyles}
          menuPortalTarget={document.body}
          value={states.find((state) => state.value === selectedState) || null}
        />
      </Form.Group>
      <Form.Group  className="mb-3">
        <Form.Label htmlFor="name">
          {' '}
          Ciudad
        </Form.Label>
          <Select
            isClearable
            className="select2 z-3"
            options={cities}
            onChange={handleCityChange}
            styles={selectStyles}
            menuPortalTarget={document.body}
            value={cities.find((c) => c.value === selectedCity) || null}
          />
      </Form.Group>
    </>
  )
}

export default CustomCityPicker
