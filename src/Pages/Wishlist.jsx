import React from 'react'
import { Col, Row } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import {
  MDBCard,
  MDBCardBody,
  MDBCardTitle,
  MDBCardText,
  MDBCardImage,
  MDBBtn
} from 'mdb-react-ui-kit';
import { Link } from 'react-router-dom';
import { deleteFromWishlist } from '../slices/wishlistSlice';
import { addToCart } from '../slices/cartSlice';


function Wishlist() {

  const wishlistArray = useSelector((state) => state.wishlistReducer)//array of wishlists products
  const dispatch = useDispatch()

  const handleWishlistToCart = (item) => {
    dispatch(addToCart(item))
    dispatch(deleteFromWishlist(item.id))
  }

  return (
    <div>
      <Row className='m-5'>
        {
          wishlistArray.length > 0 ? wishlistArray.map((item) => (
            <Col sm={12} md={6} lg={4} xl={3}>
              <MDBCard className='shadow' style={{ width: '100%', height: '550px', margin: '20px' }}>
                <MDBCardImage src={item.thumbnail} position='top' alt='...' height={'260px'} width={'100%'} />
                <MDBCardBody className='text-center'>
                  <MDBCardTitle>{item.title.slice(0, 30)}</MDBCardTitle>
                  <MDBCardTitle>{item.price}</MDBCardTitle>
                  <MDBCardText>
                    {item.description.slice(0, 40)}...
                  </MDBCardText>
                  <div className='d-flex justify-content-between'>
                    <MDBBtn onClick={() => dispatch(deleteFromWishlist(item.id))} style={{backgroundColor:'red'}}><i className='fa-solid fa-trash fa-shake fa-xl'></i></MDBBtn>
                    <MDBBtn onClick={() => handleWishlistToCart(item)} color='success'><i className='fa-solid fa-bounce fa-cart-plus fa-xl'></i></MDBBtn>
                  </div>
                </MDBCardBody>
              </MDBCard>

            </Col>
          )) :
            <div className='text-center'>
              <img style={{ borderRadius: '50%' }} src="https://cdn.dribbble.com/users/1514097/screenshots/3550111/wishlist-icon.gif" alt="" />
              <h1 className='m-2'>Your Wishlist is empty</h1>
              <Link to={'/'}>
                <button className='btn btn-danger'>Back to home</button>
              </Link>
            </div>
        }
      </Row>
    </div>
  )
}

export default Wishlist