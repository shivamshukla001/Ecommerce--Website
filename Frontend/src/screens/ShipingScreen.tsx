
import { useState } from 'react'
import { Form,Button, } from 'react-bootstrap'
import FormContainer from '../component/FormContainer'
import { useDispatch,useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { saveShippingAddress } from '../slices/CartSlice'
import CheckOutstep from '../component/CheckOutstep'
import { toast } from 'react-toastify'
const ShipingScren = () => {
  const cart = useSelector((state:any)=>state.cart)
  const {shippindAddress} = cart
  const [address, setAddress] = useState( shippindAddress?.address || '')
  const [city, setCity] = useState(shippindAddress?.city || '')
  const [postalCode, setPostalCode] = useState(shippindAddress?.postalCode || '')
  const [country, setCountry] = useState(shippindAddress?.country || '')

  
  const dispatch = useDispatch()
  const navigate = useNavigate()
   

  const submitHandler = (e:any)=>{
    e.preventDefault()
    // console.log("hello");
    if(!address || !city || !postalCode || !country) return toast.error('Please fill all the fields')
    dispatch(saveShippingAddress({address,city,postalCode,country}))
    navigate('/payment')
    
  }
  return (
    <FormContainer>
      <CheckOutstep step1 step2/>
      <h1>Shiping</h1>
      <Form onSubmit={submitHandler}>
        <Form.Group controlId='address' className='my-2'>
          <Form.Label>Address</Form.Label>
          <Form.Control
            type='text'
            placeholder='Enter address'
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          ></Form.Control>
        </Form.Group>
        <Form.Group controlId='city' className='my-2'>
          <Form.Label>City</Form.Label>
          <Form.Control
            type='text'
            placeholder='City'
            value={city}
            onChange={(e) => setCity(e.target.value)}
          ></Form.Control>
        </Form.Group>

        <Form.Group controlId='PostalCode' className='my-2'>
          <Form.Label>PostalCode</Form.Label>
          <Form.Control
            type='text'
            placeholder='Enter Your Postal Code'
            value={postalCode}
            onChange={(e) => setPostalCode(e.target.value)}
          ></Form.Control>

          
        </Form.Group>

        <Form.Group controlId='country' className='my-2'>
          <Form.Label>Country</Form.Label>
          <Form.Control
            type='text'
            placeholder='Enter address'
            value={country}
            onChange={(e) => setCountry(e.target.value)}
          ></Form.Control>

          
        </Form.Group>
        <Button type='submit' variant='primary' className='my-2'>Continue</Button>
      </Form>
    </FormContainer>
  )
}

export default ShipingScren