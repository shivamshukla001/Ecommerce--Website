import React from 'react'
import { useEffect } from 'react'
import { Link,useNavigate } from 'react-router-dom'
import { useSelector,useDispatch } from 'react-redux'
import { Row,Col,ListGroup,Image,Card,Button } from 'react-bootstrap'
import CheckOutstep from '../component/CheckOutstep'
import {toast} from 'react-toastify'
import Loader from '../component/Loader'
import Messaging from '../component/Messaging'
import { useCreateOrderMutation } from '../slices/orderApiSlices'
import { clearCartItems } from '../slices/CartSlice'
const PlaceOrder = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const cart = useSelector((state:any)=>state.cart)
    const [createOrder, {isLoading, error}] = useCreateOrderMutation();
    useEffect(() => {
        if(!cart.shippingAddress.address){
            navigate('/shipping')
        }else if(!cart.paymentMethod){
            navigate('/payment')
        }
    },[cart.paymentMethod , cart.shippingAddress.address,navigate])

    const placeOrderHandler = async()=>{
        try {
            const res = await createOrder({
                orderItems:cart.cartItems,
                shippingAddress:cart.shippingAddress,
                paymentMethod:cart.paymentMethod,
                itemsPrice:cart.itemsPrice,
                taxPrice:cart.taxPrice,
                shippingPrice:cart.shippingPrice,
                totalPrice:cart.totalPrice
            }).unwrap();
            dispatch(clearCartItems())
            navigate(`/order/${res._id}`)
            
        } catch (error:any) {
            toast.error(error)
        }
    }
  return (
   <div>
    <CheckOutstep step1 step2 step3 step4/>
   <Row>
    <Col md={8} style={{margin:'auto',padding:'20px'}}>
        <ListGroup variant='flush'>
            <ListGroup.Item>
                <h2>Shipping</h2>
                <p>
                    <strong>Address:</strong>{cart.shippingAddress.address},{cart.shippingAddress.city},{cart.shippingAddress.postalCode},{cart.shippingAddress.country}
                </p>
            </ListGroup.Item>
            <ListGroup.Item>
                <h2>Payment Method</h2>
                <p>
                    <strong>Method:</strong>{cart.paymentMethod}
                </p>
            </ListGroup.Item>
            <ListGroup.Item>
                <h2>Order Items</h2>
                {cart.cartItems.length===0?<Messaging variant='info'>Your Cart is Empty</Messaging>:(
                    <ListGroup variant='flush'>
                        {cart.cartItems.map((item:any,index:number)=>(
                            <ListGroup.Item key={index}>
                                <Row>
                                    <Col md={1}>
                                        <Image src={item.image} alt={item.name} fluid rounded/>
                                    </Col>
                                    <Col>
                                        <Link to={`/product/${item.product}`}>{item.name}</Link>
                                    </Col>
                                    <Col md={4}>
                                        {item.qty} x ${item.price} = ${item.qty*item.price}
                                     </Col>
                                </Row>
                            </ListGroup.Item>
                        ))}
                    </ListGroup>
                )}
            </ListGroup.Item>
        </ListGroup>
    </Col>
    <Col md={4} >
    <Card>
        <ListGroup variant='flush'>
            <ListGroup.Item>
                <h1>Order Summary</h1>
            </ListGroup.Item>

            <ListGroup.Item>
                <Row>
                    <Col>Items</Col>
                    <Col>${cart.itemsPrice}</Col>
                </Row>
            </ListGroup.Item>

            <ListGroup.Item>
                <Row>
                    <Col>Shipping</Col>
                    <Col>${cart.shippingPrice}</Col>
                </Row>
            </ListGroup.Item>

            <ListGroup.Item>
                <Row>
                    <Col>Tax</Col>
                    <Col>${cart.taxPrice}</Col>
                </Row>
            </ListGroup.Item>

            <ListGroup.Item>
                <Row>
                    <Col>Total</Col>
                    <Col>${cart.totalPrice}</Col>
                </Row>
            </ListGroup.Item>

                <ListGroup.Item variant='flush'>
                    {error && <Messaging variant='danger'>{error}</Messaging>}
                </ListGroup.Item>
            <ListGroup.Item>
                <Button type='button' className='btn-block' disabled={cart.cartItems.length===0} onClick={placeOrderHandler}>Place order</Button>
                {isLoading && <Loader/>}
            </ListGroup.Item>
        </ListGroup>
        </Card>
        </Col>
   </Row>
   </div>
  )
}

export default PlaceOrder