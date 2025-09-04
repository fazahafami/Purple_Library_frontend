import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <>
  <div className="bg-info-subtle w-full">
    <div className="row p-5">
      <div className="col-md-4 p-3 d-flex justify-content-center align-item-center">
        <img src="https://png.pngtree.com/png-clipart/20240619/original/pngtree-open-book-logo-png-image_15366757.png" alt="logo"  width={50} height={50}/>
      <h4 className='mt-3'>Purple Library</h4>
      </div>
      <div className="col-md-4 p-3">
        <h4 className=''>Links</h4>
        <Link to={'/'}><p>Home</p></Link>
        <Link to={'/add-book'}><p>Add Book</p></Link>
      </div>
       <div className="col-md-4 p-3">
        <h4 className=''>Guides</h4>
        <p>React</p>
        <p>Axios</p>
        <p>Bootstrap</p>
      </div>
    </div>
  </div>
    </>
  )
}

export default Footer