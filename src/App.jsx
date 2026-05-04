import { useState } from 'react';
import './App.css'
import Search from './Componets/Search'
import { WEATHER_API_URL, WEATHER_API_KEY} from './Componets/api';
import Curunt from './Componets/curent/Curunt';
import Forcast from './Componets/forcast/Forcast'



function App() {
  const [curntwethr,setCurentwethr]=useState(null);
  const [kunoldi,setKunoldi]=useState(null);



  const handelresult  =(malumot)=>{ 
    const [lat , lon]=malumot.value.split(" ");

    const sanovchiobihavofetchi=fetch(      
      `${WEATHER_API_URL}/current.json?key=${WEATHER_API_KEY}&q=${lat},${lon}`
    );
    const keyingi_kun = fetch(
      `${WEATHER_API_URL}/forecast.json?key=${WEATHER_API_KEY}&q=${lat},${lon}&days=7`
    );
    Promise.all([sanovchiobihavofetchi,keyingi_kun])
      .then(async(response)=>{
        const obihavojavobi=await response[0].json();
        const keyingijavob =await response[1].json();
            setCurentwethr({citiy:malumot.label,...obihavojavobi});
            setKunoldi({citiy:malumot.label,...keyingijavob});


      })
   .catch((err) =>console.log(err));
   
    
  }
 console.log(curntwethr);
 console.log(kunoldi);
 
 
  return (
    <>
      <div className='container'>
           <Search onSearchChange={handelresult}/> 
          {curntwethr && <Curunt data={curntwethr} />} 
          {kunoldi && <Forcast data={kunoldi}/>}           
      </div>
    </>
  )
}

export default App
