import React from 'react'
import { Helmet } from 'react-helmet-async'
const Meta = ({title,discription, keyword}) => {
  return (
    <Helmet>
        <title>{title}</title>
        <meta name='description' content={discription} />
        <meta name='keyword' content={keyword} />
    </Helmet>
  )
}
Meta.defaultProps = {
    title: 'Welcome To ShopLike',
    discription: 'We sell the best products for cheap',
    keyword: 'electronics, buy electronics, cheap electronics'
}

export default Meta