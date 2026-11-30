import React from 'react'
import Header from '../components/Header/Header'
import ProductDetailsContent from '../components/ProductDetailsContent/ProductDetailsContent'
import Engagement from '../components/Engagement/Engagement'
import CarouselCards from '../components/CarouselCards/CarouselCards'
import Footer from '../components/Footer/Footer'

const ProductDetails = () => {
  return (
    <>
      <Header />
      <ProductDetailsContent />
      <Engagement />
      <CarouselCards />
      <Footer />
    </>
  )
}

export default ProductDetails