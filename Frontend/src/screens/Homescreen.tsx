
import { Row, Col } from 'react-bootstrap'
import { useGetProductsQuery } from '../slices/ProductApiSlice'
import { useParams } from 'react-router-dom';
import Product from '../component/Product'
import Loader from '../component/Loader';
import Messaging from '../component/Messaging';
import Paginate from '../component/Paginate';
import { Link } from 'react-router-dom';
import ProductCarosel from '../component/ProductCarosel';
import Meta from '../component/Meta';
const Homescreen = () => {
  const { pageNumber, keyword } = useParams<{ pageNumber: string, keyword: string }>();
  const { data, isError, isLoading } = useGetProductsQuery({ keyword, pageNumber });
  if (isError) {
    return <Messaging variant="danger">Something went wrong</Messaging>
  }
  if (isLoading) {
    return <Loader />
  }
  return (

    <div>
        {!keyword ? <ProductCarosel /> : (
        <Link to='/' className='btn btn-light mb-4'>
          Go Back
        </Link>
        )}
       <Meta title="ShopLike" />
      <h1>Latest Product </h1>
      <Row>
        {data.products.map((p: any) => (
          <Col key={p._id} sm={12} md={6} lg={4} xl={3}>
            <Product product={p} />
          </Col>
        ))}
      </Row>
      <Paginate pages={data.pages} page={data.page} keyword={keyword ? keyword : ''} />
    </div>
  )
}

export default Homescreen