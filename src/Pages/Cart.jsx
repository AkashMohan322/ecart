import React, { useEffect, useState } from 'react'
import { Col, Row } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux'
import { MDBTable, MDBTableHead, MDBTableBody } from 'mdb-react-ui-kit';
import { Link, useNavigate } from 'react-router-dom';
import { deleteFromCart, emptyCart } from '../slices/cartSlice';


function Cart() {

  const cart = useSelector((state) => state.cartReducer)//array of cart items
  console.log(cart);

  const dispatch = useDispatch()

  const navigate = useNavigate()

  const [total, setTotal] = useState(0)

  const getCartTotal = () => {
    if (cart.length > 0) {
      setTotal(cart.map(item => item.price).reduce((p1, p2) => p1 + p2))
    }
    else {
      setTotal(0)
    }
  }
  console.log(total);

  const handleCheckout = () => {
    dispatch(emptyCart())
    alert("Order placed successfully")
    navigate('/')
  }

  useEffect(() => {
    getCartTotal()
  }, [cart])


  return (
    <>
      <Row>
        <Col className='container m-4'>
          {
            cart.length > 0 ?
              <MDBTable className='border border-2 rounded' hover>
                <MDBTableHead>
                  <tr>
                    <th scope='col'>#</th>
                    <th scope='col'>Product Name</th>
                    <th scope='col'>Image</th>
                    <th scope='col'>Price</th>
                    <th scope='col'>Action</th>
                  </tr>
                </MDBTableHead>
                <MDBTableBody>

                  {
                    cart.map((item, index) => (
                      <tr>
                        <th scope='row'>{index + 1}</th>
                        <td className='fs-5'>{item.title}</td>
                        <td><img style={{ borderRadius: '4px' }} width={'200px'} height={'200px'} src={item.thumbnail} alt="" /></td>
                        <td className='fs-5'>${item.price}</td>
                        <td><i onClick={() => dispatch(deleteFromCart(item.id))} style={{ color: 'red' }} className='fa-solid fa-trash fa-shake fs-5'></i></td>
                      </tr>
                    ))
                  }

                </MDBTableBody>
              </MDBTable> :
              <div className='text-center my-3'>
                <img style={{ borderRadius: '10%' }} src="https://th.bing.com/th/id/OIP.uKmFhcf260brx6rM9o9mngAAAA?pid=ImgDet&rs=1" alt="" />
                <h1 className='m-2'>Your Cart is empty</h1>
                <Link to={'/'}>
                  <button className='btn btn-danger'>Back to home</button>
                </Link>
              </div>


          }
        </Col>
        <Col>
          <div className='border m-5 p-4 rounded'>
            <h1 className='text-center m-4'>Cart Summary</h1>
            <h3>Total Number of Products: {cart.length}</h3>
            <h2>Total: ${total}</h2>
            <div className='text-center m-3'>
              <button onClick={handleCheckout} className='btn btn-success'>Check Out</button>
            </div>
          </div>
        </Col>
      </Row>
    </>
  )
}

export default Cart