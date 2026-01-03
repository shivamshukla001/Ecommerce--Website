// import React from 'react'
import { LinkContainer } from 'react-router-bootstrap'
import { Table, Button, Row, Col } from 'react-bootstrap'
// import { useSelector,useDispatch } from 'react-redux'
import Paginate from '../component/Paginate'
import { FaEdit, FaTrash
    

 } from 'react-icons/fa'
 import { useParams } from 'react-router-dom'
 import Messaging from '../component/Messaging'
 import Loader from '../component/Loader'
//  import {toast} from 'react-toastify'
 import { useCreateProductMutation, useGetProductsQuery, useDeleteProductMutation } from '../slices/ProductApiSlice'
import { toast } from 'react-toastify'
const ProductListScreen = () => {
    const {pageNumber}=useParams<{pageNumber:string}>();
    const {data,isLoading,error, refetch}=useGetProductsQuery({pageNumber});
    const [createProduct, {isLoading:createLoading}] = useCreateProductMutation();

    const [deleteProduct,{isLoading:deleteLoading}]=useDeleteProductMutation();
    const handleDelete = async(id: any) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                await deleteProduct(id);
                refetch();
                toast.success('Product deleted successfully');
            } catch (error:any) {
                toast.error(error?.data?.message || error.message);
            }
        }
    }
    const createButtonHandler = async () => {
        if (window.confirm('Are you sure you want to create a new product?')) {
            try {
                await createProduct()
                refetch();
                toast.success('Product created successfully');
                // Optionally, navigate to the edit page of the newly created product
                // navigate(`/admin/product/${newProduct._id}/edit`);
            } catch (error:any) {
                toast.error(error?.data?.message || error.message);
            }
        }
    }
        
  return (
    <>
        <Row className="align-items-center">
        <Col>   
        <h1>Products</h1>
        </Col>
        <Col className="text-end">
            <Button className="btn-sm my-3" onClick={createButtonHandler}>
                <FaEdit /> Create Product
        </Button>
        </Col>
    </Row>
    {createLoading && <Loader />}
    {deleteLoading && <Loader />}
    {isLoading ? (
          <Loader />
        ) : error ? (   
            <Messaging variant="danger">{error}</Messaging>
        ):(
          <Table striped hover responsive className="table-sm"> 
          <thead>
            <tr>
                <th>ID</th>
                <th>NAME</th>
                <th>PRICE</th>
                <th>CATEGORY</th>
                <th>BRAND</th>
                <th></th>

            </tr>
          </thead>
          <tbody>
            {data.products.map((product:any) => (
                <tr key={product._id}>
                <td>{product._id}</td>
                <td>{product.name}</td>
                <td>${product.price}</td>
                <td>{product.category}</td>
                <td>{product.brand}</td>
                <td>
                  <LinkContainer to={`/admin/product/${product._id}/edit`}>     
                    <Button variant="light" className="btn-sm mx-2">
                      <FaEdit />
                    </Button>
                    </LinkContainer>
                    <Button variant="danger" className="btn-sm" onClick={()=>handleDelete(product._id)}>
                        <FaTrash style={{ color: 'white' }} />
                    </Button>
                </td>
                </tr>
            )
            )}
            </tbody>
          </Table>
        )}
        <Paginate pages={data?.pages} page={data?.page} isAdmin={true}/>
    </>
  )
}

export default ProductListScreen