import { useState } from "react"
import Rating from "../component/Rating"
import {
    useDispatch, useSelector

} from "react-redux"
import { useNavigate } from "react-router-dom"
import Meta from "../component/Meta"
import { Link } from 'react-router-dom'
import { useGetProductByIdQuery, useCreateReviewMutation } from "../slices/ProductApiSlice"
import { addTocart } from "../slices/CartSlice"
import { Row, Button, Col, Image, ListGroup, Card, Form } from "react-bootstrap"
import { useParams } from "react-router-dom"
import Loader from "../component/Loader"
import Messaging from "../component/Messaging"
import { toast } from 'react-toastify'
// import Product from "../component/Product"
interface PropsType {
    data: any;
    isError: any;
    isLoading: any;
    name: string;
    image: string;
    description: string;
    rating: number;
    price: number;
    numreviews: number;
    countInStock: number;
    category: string;
    brand: string;
}

const Productscreen = () => {

    const [qty, setQty] = useState(1)
    const [rating, setRating] = useState(0)
    const [comment, setComment] = useState('')
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const { id: productId } = useParams()

    const { data: product, isError, isLoading, refetch } = useGetProductByIdQuery<PropsType>(productId)
    console.log(product);
    
    const [createReview] = useCreateReviewMutation()
    const { userInfo } = useSelector((state: any) => state.auth)
    const addtoCardHandler = () => {
        dispatch(addTocart({ ...product, qty }))
        navigate('/cart')
    }
    const handlerReviewSubmit = async (e: any) => {
        e.preventDefault()
        try {
            await createReview({
                productId,
                rating,
                comment
            }).unwrap()
            refetch()
            toast.success('Review Submit Successfully')
            setRating(0)
            setComment('')
        } catch (err: any) {
            toast.error(err?.data?.message || err.error)
        }
    }
    // if (isError) {
    //     return <Messaging variant='danger' >Something went wrong</Messaging>
    // }
    // if (isLoading) {
    //     return <Loader />
    // }
    return (
        < >
            <Link to='/' className="btn btn-light my-3 ">Go Back</Link>

            {isLoading ? (<Loader/>) : isError ? (<Messaging variant="danger">Something went wrong</Messaging>) : (
                <>
                <Meta title={product?.name} />

                <Row  >
                    <Col md={5} >
                        <Image src={product?.image} alt={product?.name} fluid />

                    </Col>
                    <Col md={4} >
                        <ListGroup variant="flush">
                            <ListGroup.Item>
                                <h3>{product?.name}</h3>
                            </ListGroup.Item>
                            <ListGroup.Item>
                                <Rating value={product?.rating} text={`${product?.numreviews} reviews`} />
                            </ListGroup.Item>
                            <ListGroup.Item>
                                Price : ${product?.price}
                            </ListGroup.Item>
                            <ListGroup.Item>
                                Description : {product?.description}
                            </ListGroup.Item>
                        </ListGroup>
                    </Col>
                    <Col md={3} >
                        <Card>
                            <ListGroup variant="flush">
                                <ListGroup.Item>
                                    <Row>
                                        <Col>Price:</Col>
                                        <Col>
                                            <strong>${product?.price}</strong>
                                        </Col>
                                    </Row>
                                </ListGroup.Item>
                                <ListGroup.Item>
                                    <Row>
                                        <Col>Status:</Col>
                                        <Col>
                                            <strong>{product.countInStock > 0 ? "In Stock" : "Out of Stock"}</strong>
                                        </Col>
                                    </Row>
                                </ListGroup.Item>
                                {product.countInStock > 0 && (
                                    <ListGroup.Item>
                                        <Row>
                                            <Col>Qty</Col>

                                            <Col>
                                                <Form.Control as="select" onChange={(e: any) => setQty(Number(e.target.value))} >
                                                    {[...Array(product.countInStock).keys()].map((x: any) => (
                                                        <option key={x + 1} value={x + 1}>
                                                            {x + 1}
                                                        </option>
                                                    ))}
                                                </Form.Control>
                                            </Col>
                                            <Col>
                                            </Col>
                                        </Row>
                                    </ListGroup.Item>
                                )}
                                <ListGroup.Item>
                                    <Button className="btn-block" type="button" disabled={product.countInStock === 0} onClick={addtoCardHandler} >
                                        Add to Cart
                                    </Button>
                                </ListGroup.Item>

                            </ListGroup>
                        </Card>
                    </Col>
                </Row>
                <Row className="review">
                    <Col md={6}>
                        <h2>Reviews</h2>
                        {product && product.review && product.review.length === 0 && <Messaging>No Reviews</Messaging>}
                        <ListGroup variant="flush">
                            {product && product.review && product.review.map((review: any) => (
                                <ListGroup.Item key={review._id}>
                                    <strong>{review.name}</strong>

                                    <Rating value={review.rating} />
                                    {/* <p>{review.createdAt.sub(0, 10)}</p> */}
                                    <p>{review.comment}</p>
                                </ListGroup.Item>
                            ))}
                            <ListGroup.Item>
                                <h2>Write a Customer Review</h2>
                                {userInfo ? (
                                    <Form onSubmit={handlerReviewSubmit}>
                                        <Form.Group controlId="rating" className="my-2">
                                            <Form.Label>Rating</Form.Label>
                                            <Form.Control as="select" value={rating} onChange={(e: any) => setRating(Number(e.target.value))} >
                                                <option value="">Select...</option>
                                                <option value="1">1 - Poor</option>
                                                <option value="2">2 - Fair</option>
                                                <option value="3">3 - Good</option>
                                                <option value="4">4 - Very Good</option>
                                                <option value="5">5 - Excellent</option>
                                            </Form.Control>
                                        </Form.Group>
                                        <Form.Group controlId="comment" className="my-2">
                                            <Form.Label>Comment</Form.Label>
                                            <Form.Control as="textarea" rows={3} value={comment} onChange={(e: any) => setComment(e.target.value)} ></Form.Control>
                                        </Form.Group>
                                        <Button type="submit" variant="primary" className="mt-3" >Submit</Button>
                                    </Form>
                                ) : (
                                    <Messaging>Please <Link to='/login'>sign in</Link> to write a review </Messaging>
                                )}
                            </ListGroup.Item>
                        </ListGroup>
                    </Col>

                </Row>
            </>
            )}
        </>
    )
}

export default Productscreen