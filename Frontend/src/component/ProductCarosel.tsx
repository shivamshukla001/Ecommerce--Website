// import React from 'react'
// import { Link } from 'react-router-dom'
// import { Carousel,Image } from 'react-bootstrap'
// import Loader from './Loader'
// import Messaging from './Messaging'
// import { useGetTopProductsQuery } from '../slices/ProductApiSlice'
// const ProductCarosel = () => {
//     const {data:products,isLoading,error}=useGetTopProductsQuery()
//   return (
//     isLoading ? <Loader/> : error ? <Messaging variant='danger'>{'Something went wrong'}</Messaging> : (
//         <Carousel pause='hover' className='bg-primary mb-4'>
//             {products.map((product:any)=>(  
//                 <Carousel.Item key={product._id} className='images' >
//                     <Link to={`/product/${product._id}`}>
//                        <Image src={product.image} alt={product.name} fluid/>
//                         <Carousel.Caption style={{position:'absolute',
//                             width:'100%',bottom:'0px',
//                             left:'0px', right:'0px', backgroundColor:'rgba(0,0,0,0.5)'}}>
//                             <h4>{product.name} (${product.price})</h4>
//                         </Carousel.Caption>
//                     </Link>
//                 </Carousel.Item>
//             ))}
//         </Carousel>
//     )

//   )
// }

// export default ProductCarosel

import React from 'react'

const ProductCarosel = () => {
  return (
    <div>
        
    </div>
  )
}

export default ProductCarosel