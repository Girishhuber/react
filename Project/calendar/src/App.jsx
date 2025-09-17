import { useState } from 'react'
import left_arrow from "./assets/arrow-left-circle-fill.svg"
import right_arrow from "./assets/arrow-right-circle-fill.svg"
import './App.css'

const days_of_week =['Sun','Mon','Tue','Wed','Thur','Fri','Sat'];
const Months =['January','February','March','April','May','June','July','August','September','October','November','December'] ;

function App() {

  const [selectedDate,setSelectedDate] = useState(new Date())
  const daysInMonth = ()=>{
    const daysArray = [];

    const firstDay= new Date(selectedDate.getFullYear(),selectedDate.getMonth(),1);

    const lastDay = new Date(selectedDate.getFullYear(),selectedDate.getMonth()+1,0);

    for(let i =0;i<firstDay.getDay();i++){
      daysArray.push(null);
    }

    for(let i =1;i<=lastDay.getDate();i++){
      daysArray.push(new Date(selectedDate.getFullYear(),selectedDate.getMonth(),i))
    }

    return daysArray
  }

  const isSameday = (date1,date2)=>{
    return date1.getDate()===date2.getDate() && date1.getMonth()===date2.getMonth()
    && date1.getFullYear()===date2.getFullYear();

  }
  
  const change_month=(e)=>{
    const new_month = parseInt(e.target.value,10);
    setSelectedDate(new Date(selectedDate.getFullYear(),new_month,1))

  }

  const change_year=(e)=>{
    const new_year = parseInt(e.target.value);
    setSelectedDate(new Date(new_year,selectedDate.getMonth(),1))
  }
  return (
    <>
      <div className='calendar'>
        <div className='header'>
          <button onClick={()=>{
            setSelectedDate(new Date(selectedDate.getFullYear(),selectedDate.getMonth()-1,1))
          }}>
            <img src={left_arrow} alt="" />
          </button>
          <select value = {selectedDate.getMonth()} onChange={change_month}>
            {Months.map((month,index)=>(
              <option key={index} value={index}>{month}</option>
            ))}
          </select>
          <select value={selectedDate.getFullYear()} onChange={change_year}>
            {
              Array.from({length:10},(_,i)=>selectedDate.getFullYear()-5+i).
              map((year)=>(
                <option key={year} value={year}>{year}</option>
              ))}
          </select>
          <button onClick={()=>{
            setSelectedDate(new Date(selectedDate.getFullYear(),selectedDate.getMonth()+1,1))
          }}>
            <img src={right_arrow} alt="" />
          </button>
        </div>
        <div className='daysofWeek'>
          {days_of_week.map((day)=>(
            <div key ={day}>{day}</div>
          ))}
        </div>
        <div className='days'>
            {daysInMonth().map((day,index) => (
              <div key={index} className={day?(isSameday(day,new Date()))?'day current':'day':'empty'}>
              {day?day.getDate():" "}
              </div>
            ))}
        </div>
      </div>
    </>
  )
}

export default App
