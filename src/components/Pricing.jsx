
import React from 'react'
import { Check } from 'lucide-react'
import { Link } from 'react-router-dom';


const Pricing = () => {
  const pricing =[

    {
      imgUrl:"/pricing.jpg",
      title: "quaterly",
      price: 1800,
      length:3
    },  
       {
      imgUrl:"/pricing.jpg",
      title: "Half-yearly",
      price: 3600,
      length:6
    },  
       {
      imgUrl:"/pricing.jpg",
      title: "Yearly",
      price: 7000,
      length:12
    }  
  ]
  return (
    <section className='pricing'>
      <h1>Oberoi's Fitenss Plans</h1>
      <div className="wrapper">
        {
          pricing.map(element =>{
            return(
              <div className="card" key={element.title}>
                <img src={element.imgUrl} alt={element.title} />
                <div className="title">
                  <h1>{element.title}</h1>
                  <h1>PACKAGE</h1>
                  <h3>Rs {element.price}</h3>
                  <p>For {element.length} Months</p>
                </div>

                <div className="description">
                  <p>
                    <Check />  Equipment
                  </p>
                   <p>
                    <Check /> Personal Trainer 
                  </p>
                   <p>
                    <Check /> Free Restroom
                  </p>
                   <p>
                    <Check />  24/7 Skilled Supports
                  </p>
                  <Link to={"/"}>JOIN NOW</Link>
                </div>

              </div>
            )
          })
        }
      </div>

    </section>
  )
}

export default Pricing