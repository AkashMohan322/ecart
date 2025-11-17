import React, { useState } from 'react'
import {
  MDBCard,
  MDBCardBody,
  MDBCardTitle,
  MDBCardText,
  MDBCardImage,
  MDBBtn
} from 'mdb-react-ui-kit';
import { Col, Row } from 'react-bootstrap'
import useFetch from '../Hooks/useFetch';
import { useDispatch } from 'react-redux';
import { addToWishlist } from '../slices/wishlistSlice';
import { addToCart } from '../slices/cartSlice';


function Home() {

  const data = useFetch('https://dummyjson.com/products')
  console.log(data);
  const dispatch = useDispatch()

  return (
    <>
      <Row className='m-5'>
        {
          data.length > 0 ? data.map((item) => (
            <Col sm={12} md={6} lg={4} xl={3}>
              <MDBCard className='shadow' style={{ width: '100%', height: '550px', margin: '20px' }}>
                <MDBCardImage src={item.thumbnail} position='top' alt='...' height={'260px'} width={'100%'} />
                <MDBCardBody className='text-center'>
                  <MDBCardTitle>{item.title.slice(0, 20)}</MDBCardTitle>
                  <MDBCardTitle>${item.price}</MDBCardTitle>
                  <MDBCardText>
                    {item.description.slice(0, 40)}...
                  </MDBCardText>
                  <div className='d-flex justify-content-between'>
                    <MDBBtn onClick={() => dispatch(addToWishlist(item))}><i className='fa-solid fa-heart fa-beat fa-xl'></i></MDBBtn>
                    <MDBBtn onClick={() => dispatch(addToCart(item))} color='success'><i className='fa-solid fa-bounce fa-cart-plus fa-xl'></i></MDBBtn>
                  </div>
                </MDBCardBody>
              </MDBCard>

            </Col>
          )) : "No products available"
        }
      </Row>
    </>
  )
}

export default Home