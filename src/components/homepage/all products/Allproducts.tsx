"use client"

import styled from "styled-components"
import Link from "next/link"

// Styled Components
const SectionContainer = styled.section`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
`

const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 2.5rem;
  text-align: center;
`

const Line = styled.span`
  height: 1px;
  width: 100px;
  background-color: #555;
  display: inline-block;
  
  @media (min-width: 768px) {
    width: 150px;
  }
`

const Title = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  color: #555;
  margin: 0 1rem;
  text-transform: uppercase;
  
  @media (min-width: 768px) {
    font-size: 1.75rem;
  }
`

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  
  @media (min-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
  }
`

const ProductCard = styled(Link)`
  display: block;
  text-decoration: none;
  color: inherit;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`

const ProductImageContainer = styled.div`
  position: relative;
  width: 100%;
  height: 0;
  padding-bottom: 133%; /* 3:4 aspect ratio */
  overflow: hidden;
  background-color: #f9f5f1;
`

const ProductImage = styled.img`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
  
  ${ProductCard}:hover & {
    transform: scale(1.03);
  }
`

const ProductInfo = styled.div`
  padding: 1rem 0.5rem;
  text-align: center;
`

const ProductName = styled.h3`
  font-size: 1rem;
  font-weight: 500;
  margin-bottom: 0.5rem;
`

const ProductPrice = styled.p`
  font-size: 0.9rem;
  color: #666;
`

// Main Component
export default function AllProductsSection() {
  const products = [
    {
      id: 1,
      name: "Pink Embroidered Outfit",
      price: "$89.99",
      image: "/images/home-page-imgs/Rectangle 1.png",
      href: "/products/pink-embroidered-outfit",
    },
    {
      id: 2,
      name: "Mustard Patterned Kurta",
      price: "$79.99",
      image: "/images/home-page-imgs/Rectangle 2.png",
      href: "/products/mustard-patterned-kurta",
    },
    {
      id: 3,
      name: "Black & White Printed Set",
      price: "$94.99",
      image: "/images/home-page-imgs/Rectangle 1.png",
      href: "/products/black-white-printed-set",
    },
  ]

  return (
    <SectionContainer>
      <TitleContainer>
        <Line />
        <Title>ALL PRODUCTS</Title>
        <Line />
      </TitleContainer>

      <ProductGrid>
        {products.map((product) => (
          <ProductCard key={product.id} href={product.href}>
            <ProductImageContainer>
              <ProductImage src={product.image} alt={product.name} />
            </ProductImageContainer>
            <ProductInfo>
              <ProductName>{product.name}</ProductName>
              <ProductPrice>{product.price}</ProductPrice>
            </ProductInfo>
          </ProductCard>
        ))}
      </ProductGrid>
    </SectionContainer>
  )
}
