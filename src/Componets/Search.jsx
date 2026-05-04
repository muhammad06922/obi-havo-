import React, { useState } from 'react'
import { AsyncPaginate } from "react-select-async-paginate";
import { GEO_API_URL } from './api';

function Search({ onSearchChange }) {

  const [search, setSearch] = useState(null);
  const [inputeval , setinputeval] = useState("")



  const handelSelect = (malumot) => {
    setSearch(malumot)
    setinputeval(malumot.label)
    onSearchChange(malumot)
  }

  const loadOptions = (inputValue) => {
    if(!inputValue || inputValue.length<3 ){
      return Promise.resolve({options:[]})
    }



       return fetch(`${GEO_API_URL}?name=${inputValue}&count=10&language=en&format=json`)
      .then(response => response.json())
      .then((response) => {
        console.log("api javobi : - ", response);

        if (response.results ) {
          return {
            options: response.results.map((city) => {
              return {
                value: `${city.latitude} ${city.longitude}`,
                label: `${city.name}, ${city.country_code}`,
              }
            }
            )
          }
        }
        else {
          return {
            options: [{ value: " {(:)}", label: "Shahar topilmadi " }]
          }
        }
      }

      )
      .catch(err => console.log(err));

  }

  return (
    <AsyncPaginate
      placeholder="search for city"
      debounceTimeout={900}
      value={search}
      inputValue={inputeval}
      onInputChange={(val)=>setinputeval(val)}
      onChange={handelSelect}
      loadOptions={loadOptions}
    />
  )

}

export default Search
