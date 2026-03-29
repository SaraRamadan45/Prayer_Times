import { useEffect,useState } from "react"
import Prayer from "./component/Prayer/Prayer"
import axios from "axios"
function App() {
  const [prayerTime, setPrayerTime] = useState({})
  const [dataTime, setDataTime] = useState("")
  const [cityName, setCityName] = useState("Cairo")
 const cities=[
   {name:'القاهرة',value:'Cairo'},
    {name:'الاسكندرية',value:'Alexandria'},
    {name:'المنصورة',value:'Mansoura'},
    {name:'الزقازيق',value:'Zagazig'},
    {name:'المنيا',value:'Minya'},
    {name:'السويس',value:'Suez'},
    {name:'الفيوم',value:'Fayoum'},
    {name:'بني سويف',value:'Beni Suef'},
    {name:'الشرقية',value:'Sharqia'},
    {name:'الغربية',value:'Gharbia'},
    {name:'الدقهلية',value:'Dakahlia'},
    {name:'المنوفية',value:'Monufia'},
    {name:'قنا',value:'Qena'},
    {name:'الأقصر',value:'Luxor'},
    {name:'أسوان',value:'Aswan'},
    {name:'البحر الأحمر',value:'Red Sea'},
    {name:'مطروح',value:'Matrouh'},
    {name:'الوادى الجديد',value:'New Valley'},
    {name:'جنوب سيناء',value:'South Sinai'},
    {name:'شمال سيناء',value:'North Sinai'},
    {name:'بورسعيد',value:'Port Said'},
    {name:'دمياط',value:'Damietta'},
    {name:'كفر الشيخ',value:'Kafr El Sheikh'},
    {name:'الاسماعيلية',value:'Ismailia'},
     {name:'المنوفية',value:'Monufia'},
     
 ]
  let fetchPrayerTime=async()=>{
   const {data}=await axios.get(`https://api.aladhan.com/v1/timingsByCity?city=Cairo&country=${cityName}`)
     setPrayerTime(data.data.timings)
     setDataTime(data.data.date.gregorian.date)
  }
useEffect(()=>{
  fetchPrayerTime()
},[cityName])
 
const formatTimes=(time)=>{
  if(!time) return "00:00"
  let [hours,minutes]=time.split(':').map(Number)
  const pred=hours>=12?'PM':'AM'
   hours=hours%12 || 12
   return `${hours}:${minutes <10 ? '0'+minutes:minutes} ${pred}`
}
  return (
    <>
      <section>
        <div className="container">
          <div className="top_section">
            <div className="city">
              <h3>المدينة </h3>
              <select name="" id="" onChange={(e)=>setCityName(e.target.value)}>
                 {cities.map((item,index)=>
                  <option key={index} value={item.value}>{item.name}</option>
                )}
               
                
              </select>
            </div>
            <div className="date">
              
              <h3>التاريخ</h3>
              <h4>{dataTime}</h4>
               
                </div>

          </div>
 
          <Prayer name={'الفجر'} time={formatTimes(prayerTime.Fajr)}/>
          <Prayer name={'الشروق'} time={formatTimes(prayerTime.Sunrise)}/>
          <Prayer name={'الظهر'} time={formatTimes(prayerTime.Dhuhr)}/>
          <Prayer name={'العصر'} time={formatTimes(prayerTime.Asr)}/>
          <Prayer name={'المغرب'} time={formatTimes(prayerTime.Maghrib)}/>
          <Prayer name={'العشاء'} time={formatTimes(prayerTime.Isha)}/>
        </div>
      </section>
    </>
  )
}

export default App
