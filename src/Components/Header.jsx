import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { MDBBadge, MDBBtn } from 'mdb-react-ui-kit';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Header() {

  const wishlist=useSelector((state)=>state.wishlistReducer)//array of wishlist
  console.log(wishlist);

  const cart=useSelector((state)=>state.cartReducer)//array of cart items
  console.log(cart);

  return (
    <div><Navbar collapseOnSelect expand="lg" className="bg-dark">
    <Container>
        <i className='fa-solid fa-flip fa-shopping-cart fs-1'></i>
      <Navbar.Brand href="/" className='text-light fs-1 ms-1'>Trend Zone</Navbar.Brand>
      <Navbar.Toggle aria-controls="responsive-navbar-nav" />
      <Navbar.Collapse id="responsive-navbar-nav">
        <Nav className="me-auto">
        </Nav>
        <Nav>
        <Link to={'/wishlist'}>
        <Nav.Link href="#deets" >
            <i className='fa-solid fa-heart text-primary fs-4 m-2'></i>
            <MDBBadge color='dark' light pill className='text-danger position-absolute translate-middle'>
          {wishlist.length}
          <span class="visually-hidden">unread messages</span>
        </MDBBadge>
          </Nav.Link>
        </Link>
        
          <Link to={'/cart'}>
          <Nav.Link eventKey={2} href="#memes">
           <i className='fa-solid fa-cart-plus text-success fs-4 m-2'></i>
           <MDBBadge color='dark' light pill className='text-danger position-absolute translate-middle'>
          {cart.length}
          <span class="visually-hidden">unread messages</span>
        </MDBBadge>
          </Nav.Link>
          </Link>
        </Nav>
      </Navbar.Collapse>
    </Container>
  </Navbar></div>
  )
}

export default Header