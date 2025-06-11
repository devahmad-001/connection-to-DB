"use client"

import styled from "styled-components"

// Styled Components
const SectionContainer = styled.section`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
`

const HeaderContainer = styled.div`
  position: relative;
  text-align: center;
  margin-bottom: 3rem;
`

const HeaderBox = styled.div`
  display: inline-block;
  background-color: #5a5a56;
  padding: 1rem 2rem;
  position: relative;
  z-index: 2;
  max-width: 400px;
`

const HeaderTitle = styled.h2`
  color: white;
  font-size: 1.5rem;
  font-weight: 500;
  margin: 0;
  text-align: center;
`

const HeaderSubtitle = styled.p`
  color: white;
  font-size: 1.2rem;
  margin: 0.25rem 0 0;
  text-align: center;
`

const HeaderLine = styled.div`
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 1px;
  background-color: #777;
  z-index: 1;
`

const SecondHeaderLine = styled.div`
  position: absolute;
  top: calc(50% + 20px);
  left: 15%;
  right: 15%;
  height: 1px;
  background-color: #777;
  z-index: 1;
`

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  
  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`

const ProductCard = styled.div`
  display: flex;
  flex-direction: column;
`

const ImageContainer = styled.div`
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
`

const ProductInfo = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 0.75rem 0;
`

const ProductDetails = styled.div`
  flex: 1;
`

const ProductName = styled.h3`
  font-size: 0.9rem;
  font-weight: 600;
  color: #333;
  margin: 0 0 0.25rem;
`

const ProductMaterial = styled.p`
  font-size: 0.8rem;
  color: #666;
  margin: 0 0 0.25rem;
`

const ProductPrice = styled.p`
  font-size: 0.8rem;
  color: #666;
  margin: 0;
`

const BuyButton = styled.button`
  background-color: white;
  border: 1px solid #ccc;
  border-radius: 20px;
  padding: 0.4rem 1rem;
  font-size: 0.8rem;
  color: #333;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background-color: #f5f5f5;
    border-color: #999;
  }
`

// Main Component
export default function ProductShowcase() {
  const products = [
    {
      id: 1,
      name: "Classic Kameez",
      material: "Printed | Cambric",
      price: "Rs. 2,690",
      image: "/images/buy products/buyproduct4.jpeg",
      href: "/products/classic-kameez",
    },
    {
      id: 2,
      name: "Deep Shoulder",
      material: "Turn Dyed Embroidered",
      price: "Rs. 5,490",
      image: "/images/buy products/buyproduct5.jpeg",
      href: "/products/deep-shoulder",
    },
    {
      id: 3,
      name: "Classic Kurta",
      material: "Printed | Cambric",
      price: "Rs. 3,290",
      image: "/images/buy products/buyproduct6.jpeg",
      href: "/products/classic-kurta",
    },
    {
      id: 3,
      name: "Classic Kurta",
      material: "Printed | Cambric",
      price: "Rs. 3,290",
      image: "/images/buy products/buyproduct7.jpeg",
      href: "/products/classic-kurta",
    },
    {
      id: 3,
      name: "Classic Kurta",
      material: "Printed | Cambric",
      price: "Rs. 3,290",
      image: "/images/buy products/buyproduct8.jpeg",
      href: "/products/classic-kurta",
    },
    {
      id: 3,
      name: "Classic Kurta",
      material: "Printed | Cambric",
      price: "Rs. 3,290",
      image: "/images/buy products/buyproduct9.jpeg",
      href: "/products/classic-kurta",
    },
    {
      id: 3,
      name: "Classic Kurta",
      material: "Printed | Cambric",
      price: "Rs. 3,290",
      image: "/images/buy products/buyproduct10.jpeg",
      href: "/products/classic-kurta",
    },
    {
      id: 3,
      name: "Classic Kurta",
      material: "Printed | Cambric",
      price: "Rs. 3,290",
      image: "/images/buy products/buyproduct11.jpeg",
      href: "/products/classic-kurta",
    },
    {
      id: 3,
      name: "Classic Kurta",
      material: "Printed | Cambric",
      price: "Rs. 3,290",
      image: "/images/buy products/buyproduct3.jpeg",
      href: "/products/classic-kurta",
    },
  
]

  return (
    <SectionContainer>
      <HeaderContainer>
        <HeaderLine />
        <HeaderBox>
          <HeaderTitle>ALL PRODUCTS</HeaderTitle>
          <HeaderSubtitle>of</HeaderSubtitle>
          <HeaderSubtitle>1 pcs suit's</HeaderSubtitle>
        </HeaderBox>
        <SecondHeaderLine />
      </HeaderContainer>

      <ProductGrid>
        {products.map((product) => (
          <ProductCard key={product.id}>
            <ImageContainer>
              <ProductImage src={product.image || "/placeholder.svg"} alt={product.name} />
            </ImageContainer>
            <ProductInfo>
              <ProductDetails>
                <ProductName>{product.name}</ProductName>
                <ProductMaterial>{product.material}</ProductMaterial>
                <ProductPrice>{product.price}</ProductPrice>
              </ProductDetails>
              <BuyButton>Buy Now</BuyButton>
            </ProductInfo>
          </ProductCard>
        ))}
      </ProductGrid>
    </SectionContainer>
  )
}
