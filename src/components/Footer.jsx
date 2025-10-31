

const Footer = () => {
  return (
    <section className='flex justify-between items-center  bg-green-900 p-3 text-white'>
      <div>
        <ul>
          <li className='list-none'><img src="https://www.zilliondesigns.com/images/portfolio/ecommerce/image3.png" alt="" style={{width:100 }}/></li>
          <li className='list-none'><p>Designed and built with all the love in the world by the Luminar Team with the help of our contributers</p></li>
          <li className='list-none'>Code licenced Luminar</li>
          <li className='list-none'>Currently v5.2.3</li>
        </ul>
      </div>
      <div>
        <ul>
          <li className='list-none font-bold'>Links</li>
          <li className='list-none'>Landing Page</li>
          <li className='list-none'>Home Page</li>
          <li className='list-none'>Cart Page</li>
        </ul>
      </div>
      <div>
        <ul>
          <li className='list-none font-bold'>Guides</li>
          <li className='list-none'>React</li>
          <li className='list-none'>Tailwind CSS</li>
          <li className='list-none'>React Router</li>
        </ul>
      </div>
      <div>
        <h3>Contact Us</h3>
        <input type="text" placeholder='Enter Your Email' className="border bg-white rounded p-1" />
      </div>
    </section>
  )
}

export default Footer