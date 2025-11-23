import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'
import { FaPlane, FaCalendarCheck, FaUserTie, FaTag } from "react-icons/fa";


const App = () => {
  const facilities = [
    {
      icon: <FaPlane size={30} />,
      facility: "Airport pickup",
      description: "We provide escort from the airport to the hotel"
    },
    {
      icon: <FaCalendarCheck size={30} />,
      facility: "Easy booking",
      description: "Quick and easy booking of tours for upcoming dates"
    },
    {
      icon: <FaUserTie size={30} />,
      facility: "Best tour guide",
      description: "Our best tour guide is ready to guide your trip"
    },
    {
      icon: <FaTag size={30} />,
      facility: "Lots of promos",
      description: "Various promotions and drawings of tours"
    }
  ];

  const tours = [
    {
      img: "https://images.unsplash.com/photo-1504732099162-d8c9d5ba3bfd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHRyYXZlbGxlcnxlbnwwfHwwfHx8MA%3D%3D",
      rating: "4.9",
      topic: "Alone with nature",
      price: 120,
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1700590389658-67398e9a03f2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8dHJhdmVsbGVyfGVufDB8fDB8fHww",
      rating: "5.0",
      topic: "Mountain adventure",
      price: 180,
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1665203418163-52835a228723?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      rating: "4.8",
      topic: "City night lights",
      price: 150,
    },
    {
      img: "https://images.unsplash.com/photo-1612882765297-6af0919a6ca6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZGVlcCUyMGZvcmVzdCUyMHRyYXZlbHxlbnwwfHwwfHx8MA%3D%3D",
      rating: "5.0",
      topic: "Deep forest escape",
      price: 200,
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1667667720428-083d16150d0f?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      rating: "4.7",
      topic: "Beach sunrise walk",
      price: 110,
    },
    {
      img: "https://images.unsplash.com/photo-1637708120822-44f88f0ead0a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8YmVhY2glMjBzdW5yaXNlJTIwd2Fsa3xlbnwwfHwwfHx8MA%3D%3D",
      rating: "4.9",
      topic: "Ocean paradise",
      price: 250,
    },
    {
      img: "https://images.unsplash.com/photo-1507668339897-8a035aa9527d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2FtcGluZyUyMHVuZGVyJTIwc3RhcnN8ZW58MHx8MHx8fDA%3D",
      rating: "5.0",
      topic: "Camping under stars",
      price: 170,
    },
  ];


  return (
    <div>
      <Section1 />
      <Section2 facilities={facilities} tours={tours} />
    </div>
  )
}

export default App
