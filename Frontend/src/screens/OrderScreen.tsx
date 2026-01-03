import React from 'react'
import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Row, Col, Image, Form, Button, Card, ListGroup } from 'react-bootstrap'
import Messaging from '../component/Messaging'
import Loader from '../component/Loader'

import { usePayPalScriptReducer, PayPalButtons } from '@paypal/react-paypal-js'

import { useGetOrderDetailsQuery, useGetPaypalClientIdQuery, usePayOrderMutation, useDeliverOrderMutation } from '../slices/orderApiSlices'
import { useSelector } from 'react-redux'
import { toast } from 'react-toastify'
const OrderScreen = () => {
    const { id: orderId } = useParams();

    const { data: order, refetch, isLoading, isError } = useGetOrderDetailsQuery(orderId);
    const [payOrder, { isLoading: loadingPay }] = usePayOrderMutation();
    const [{ isPending }, paypalDispatch] = usePayPalScriptReducer();
    const { data: paypal, isLoading: loadingPayPal, isError: errorPayPal } = useGetPaypalClientIdQuery();

    const [deliverOrder, { isLoading: loadingDeliver }] = useDeliverOrderMutation();
    const { userInfo } = useSelector((state: any) => state.auth);

    useEffect(() => {
        if (!errorPayPal && !loadingPayPal && paypal.clientId) {
            const loadPaypalScript = async () => {
                paypalDispatch({
                    type: 'resetOptions',
                    value: {
                        'client-id': paypal.clientId,
                        currency: 'USD'
                    }
                });
                paypalDispatch({ type: 'setLoadingStatus', value: 'pending' });
            }
            if (order && !order.isPaid) {
                if (!window.paypal) {
                    loadPaypalScript();
                }
            }
        }
    }, [order, paypal, paypalDispatch, loadingPayPal, errorPayPal]);


    function onApprove(data: any, actions: any) {
        return actions.order.capture().then(async function () {
            try {
                await payOrder({ orderId, details });
                refetch();
                toast.success('Order Paid Successfully');
            } catch (err: any) {
                toast.error(err?.data?.message || err.error);
            }
        })
    }
    async function onApprovedTest() {
        await payOrder({ orderId, details: { payer: {} } });
        refetch();
        toast.success('Order Paid Successfully');
    }
    function onError(error: any) {
        toast.error(error.message);

    }
    function createOrder(data: any, actions: any): any {
        return actions.order.create({
            purchase_units: [{
                amount: { value: order.totalPrice }
            }]
        }).then((orderId: any) => {
            return orderId;
        })
    }
    const DELIVERoRDERhANDLER = async () => {
        try {
            await deliverOrder({ orderId });
            refetch();
            toast.success('Order Delivered Successfully');
        } catch (err: any) {
            toast.error(err?.data?.message || err.error);
        }
    }
    return (
        isLoading ? <Loader /> : isError ? <Messaging variant="danger">Something went wrong</Messaging> : (
            <>
                <h1>Order {order._id}</h1>
                <Row>
                    <Col md={8}>
                        <ListGroup>
                            <ListGroup.Item >
                                <h2>Shipping</h2>
                                <p><strong>Name: </strong>{order.user.name}</p>
                                <p><strong>Email: </strong><a href={`mailto:${order.user.email}`}>{order.user.email}</a></p>
                                <p><strong>Address:</strong>{order.shippingAddress.address},{order.shippingAddress.city},{order.shippingAddress.postalCode},{order.shippingAddress.country}</p>
                                {order.isDelivered ? <Messaging variant='success'>Delivered on {order.deliveredAt}</Messaging> : <Messaging variant='info'>Not Delivered Yet</Messaging>}
                            </ListGroup.Item>
                            <ListGroup.Item>
                                <h2>Payment Method</h2>
                                <p><strong>Method:</strong>{order.paymentMethod}</p>
                                {order.isPaid ? <Messaging variant='success'>Paid on {order.paidAt}</Messaging> : <Messaging variant='info'>Not Paid Yet</Messaging>}
                            </ListGroup.Item>
                            <ListGroup.Item>
                                <h2>Order Items</h2>
                                {order.orderItems.map((item: any) => (
                                    <ListGroup.Item key={item._id} className='d-flex justify-content-between align-items-center '>

                                        <Row>
                                            <Col md={2}>
                                                <Image src={item.image} alt={item.name} fluid rounded />
                                            </Col>
                                            <Col>
                                                <Link to={`/product/${item.product}`}>{item.name}</Link>
                                            </Col>

                                            <Col md={4}>
                                                {item.qty} x ${item.price} = ${item.qty * item.price}
                                            </Col>
                                        </Row>

                                    </ListGroup.Item>
                                ))}
                            </ListGroup.Item>
                        </ListGroup>
                    </Col>
                    <Col md={4}>
                        <Card>
                            <ListGroup>
                                <ListGroup.Item>
                                    <h2>Order Summary</h2>
                                </ListGroup.Item>
                                <ListGroup.Item>
                                    <Row>
                                        <Col>Items</Col>
                                        <Col>${order.itemsPrice}</Col>
                                    </Row>
                                    <Row>
                                        <Col>Shipping</Col>
                                        <Col>${order.shippingPrice}</Col>
                                    </Row>
                                    <Row>
                                        <Col>Tax</Col>
                                        <Col>${order.taxPrice}</Col>
                                    </Row>
                                    <Row>
                                        <Col>Total</Col>
                                        <Col>${order.totalPrice}</Col>
                                    </Row>
                                    {!order.isPaid && (
                                        <ListGroup.Item>
                                            {loadingPay && <Loader />}
                                            {isPending ? <Loader /> : (
                                                <div>
                                                    <Button onClick={onApprovedTest} style={{ marginBottom: '10px' }}>Test pay</Button>
                                                    <div>
                                                        <PayPalButtons 
                                                            createOrder={createOrder}
                                                            onApprove={onApprove}
                                                            onError={onError}>
                                                            
                                                        </PayPalButtons>
                                                    </div>
                                                </div>
                                            )}

                                        </ListGroup.Item>
                                    )}

                                  {loadingDeliver && <Loader />}
                                  {userInfo && userInfo.isAdmin && order.isPaid && !order.isDelivered && (
                                    <ListGroup.Item>
                                        <Button type='button' className='btn btn-block' onClick={DELIVERoRDERhANDLER}>Mark As Delivered</Button>
                                    </ListGroup.Item>
                                  )}    
                                </ListGroup.Item>
                            </ListGroup>
                        </Card>
                    </Col>
                </Row>
            </>
        )
    )
}

export default OrderScreen