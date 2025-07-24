import React from 'react'

const Gallery = () => {
  const gallery = ["/img9.jpg","/img10.jpg", "/img12.jpg","/img11.jpg", "/img13.jpg", "/img15.jpg","/img16.jpg", "/img17.jpg" ,"/img14.jpg",];
  return (
    <section className='gallery'>
      <h1>BETTER BEATS BEST</h1>
      <div className="images">
        <div>
          {
            gallery.slice(0,3).map((element, index) => (
              <img key={index} src={element} alt="images" />
            ))
          }
        </div>
         <div>
          {
            gallery.slice(3,6).map((element, index) => (
              <img key={index} src={element} alt="images" />
            ))
          }
        </div>
         <div>
          {
            gallery.slice(6,9).map((element, index) => (
              <img key={index} src={element} alt="images" />
            ))
          }
        </div>
      </div>

    </section>
  )
}

export default Gallery