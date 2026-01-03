import React from 'react'
import { useState } from 'react'
import { Form, Button } from 'react-bootstrap'
import {useParams, useNavigate } from 'react-router-dom'
const SearchBox = () => {
    const navigate=useNavigate();
    const {keyword:urlkeyword} = useParams<{keyword:string}>();
    const [keyword, setKeyword] = useState(urlkeyword || '');
    const handleSubmit = (e:any)=>{
        e.preventDefault();
        if(keyword.trim()){
            setKeyword('')
            navigate(`/search/${keyword}`);
        }else{
            navigate('/');
        }
    }
  return (
    <Form  className='d-flex' onSubmit={handleSubmit}>
        <Form.Control
            type='text'
            name='q'
            onChange={(e) => setKeyword(e.target.value)}
            placeholder='Search Products...'
            className='me-sm-2 ms-sm-5'
            value={keyword}
        ></Form.Control>
        <Button type='submit' variant='outline-light' className='p-2 ms-sm-2 btn-sm text-black border border-3 border-dark'>
            Search
        </Button>

    </Form>
  )
}

export default SearchBox