import {
    Accordion,
    AccordionItemButton,
    AccordionItemPanel,
    AccordionItem,
    AccordionItemHeading
} from 'react-accessible-accordion'
import '../forcast/Forcast.css';


const WEEK_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const Forcast = ({ data }) => {
    const haftakuni = new Date().getDay();
    const forcastday = WEEK_DAYS.slice(haftakuni, WEEK_DAYS.length).concat(WEEK_DAYS.slice(0, haftakuni))

    console.log(data.forecast.forecastday[0].day)

    return (
        <>
            <label className='title'> Daily </label>
            <Accordion allowZeroExpanded>
                {data.forecast.forecastday.map((item, idx) => (
                    <AccordionItem key={idx}>
                        <AccordionItemHeading>
                            <AccordionItemButton>
                                <div className='daily-item'>
                                    <img src={`https:${item.day.condition.icon}`} className='ico-small' />
                                    <label className='day'>{forcastday[idx]}</label>
                                    <label className='description'>{item.day.condition.text}</label>
                                </div>
                            </AccordionItemButton>
                        </AccordionItemHeading>
                        <AccordionItemPanel>
                            <div className="daily-details-grid">
                                <div className="daily-details-grid-item">
                                    <label>Pressure:</label>
                                    <label>{item.day.avghumidity} hPa</label>
                                </div>
                                <div className="daily-details-grid-item">
                                    <label>Humidity:</label>
                                    <label>{item.day.avghumidity}%</label>
                                </div>
                                <div className="daily-details-grid-item">
                                    <label>Max temp:</label>
                                    <label>{Math.round(item.day.maxtemp_c)}°C</label>
                                </div>
                                <div className="daily-details-grid-item">
                                    <label>Min temp:</label>
                                    <label>{Math.round(item.day.mintemp_c)}°C</label>
                                </div>
                                <div className="daily-details-grid-item">
                                    <label>Wind speed:</label>
                                    <label>{item.day.maxwind_kph} km/h</label>
                                </div>
                                <div className="daily-details-grid-item">
                                    <label>Rain chance:</label>
                                    <label>{item.day.daily_chance_of_rain}%</label>
                                </div>
                            </div>
                        </AccordionItemPanel>
                    </AccordionItem>
                ))}
            </Accordion>
        </>
    )
}



export default Forcast;