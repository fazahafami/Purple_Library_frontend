import React from 'react'
import { Container, Nav, Navbar } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <div className='w-full bg-info-subtle'>
     <Navbar className='p-5'>
                <Container>
                    <Navbar.Brand as={Link} to={'/'}><img src="https://png.pngtree.com/png-clipart/20240619/original/pngtree-open-book-logo-png-image_15366757.png"
                        width="50"
                        height="50"
                        alt='Logo'
                        className="d-inline-block  me-3"
                    />{' '}  Purple Library</Navbar.Brand>
                    <Nav className='me-auto'>
                        <Nav.Link as={Link} to={'/'}>Home</Nav.Link>
                       <Nav.Link as={Link} to={'/add-book'} >Add Book</Nav.Link>
                      
                       </Nav>

                   
                </Container>

            </Navbar>
    </div>
  )
}

export default Header