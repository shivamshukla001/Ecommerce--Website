import { Link } from 'react-router-dom'
import { Card } from 'react-bootstrap'
import Rating from './Rating'
import '../assets/styles/index.css'

const Product = ({ product }: any) => {
    return (
        <Card className='product  my-2  p-3 rounded shadow-sm h-100 d-flex '>
            <Link to={`/product/${product._id}`}>
                <Card.Img src={product.image} variant='top' style={{height: '200px', objectFit: 'cover'}} />
            </Link>
            <Card.Body className='flex-grow-1 d-flex flex-column justify-content-between'>
                <Link to={`/product/${product._id}`} className='product-title mb-2'>
                    <Card.Title as="h5">
                        <strong>{product.name}</strong>
                    </Card.Title>
                </Link>
                <div className='flex-grow-1 d-flex align-items-start'>
                    <Card.Text as="div" className='mb-2'>
                        <Rating value={product.rating} text={`${product.numreviews} reviews`} />
                    </Card.Text>
                </div>
                <Card.Text as="h5" className='mt-auto'>
                    ${product.price}
                </Card.Text>
            </Card.Body>
        </Card>
    )
}

export default Product
