"use client"

import styled from "styled-components"
import Link from "next/link"

// Styled Components
const PageContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem;
`

const SectionHeader = styled.div`
  position: relative;
  text-align: center;
  margin: 2rem 0 1.5rem;
`

const HeaderLine = styled.div`
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 1px;
  background-color: #999;
  z-index: 1;
`

const HeaderTitle = styled.h2`
  display: inline-block;
  position: relative;
  z-index: 2;
  background-color: white;
  color: #555;
  font-size: 1rem;
  font-weight: 500;
  padding: 0 1rem;
  margin: 0;
`

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.75rem;
  margin-bottom: 2rem;
  
  @media (max-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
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

const ProductImage = styled.img`
  width: 100%;
  height: auto;
  display: block;
  aspect-ratio: 3/4;
  object-fit: cover;
`

const ProductInfo = styled.div`
  padding: 0.5rem 0;
  text-align: center;
`

const ProductName = styled.h3`
  font-size: 0.8rem;
  font-weight: 500;
  margin: 0 0 0.25rem;
  color: #555;
`

const ProductPrice = styled.p`
  font-size: 0.75rem;
  color: #777;
  margin: 0;
`

const NewArrivalsSection = styled.div`
  background-color: #f5f5f5;
  padding: 1.5rem 1rem;
  margin: 2rem 0;
`

const NewArrivalsHeader = styled.h2`
  text-align: center;
  font-size: 1.1rem;
  font-weight: 500;
  color: #555;
  margin: 0 0 1.5rem;
`

const NewArrivalsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.75rem;
  
  @media (max-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`

const TopSalesHeader = styled.h2`
  text-align: center;
  font-size: 1.1rem;
  font-weight: 500;
  color: #555;
  margin: 2rem 0 1.5rem;
`

// Main Component
export default function Stitched() {
  const stitched2pcsFirst = [
    {
      id: 1,
      name: "Ladies suit AL-01",
      price: "PKR. 3,500",
      image: "/images/stitched/stiched1.jpeg",
      href: "/products/ladies-suit-al-01-burgundy",
    },
    {
      id: 2,
      name: "Ladies suit AL-01",
      price: "PKR. 3,500",
      image: "/images/stitched/stiched2.jpeg",
      href: "/products/ladies-suit-al-01-teal",
    },
    {
      id: 3,
      name: "Ladies suit AL-01",
      price: "PKR. 3,500",
      image: "/images/stitched/stiched3.jpeg",
      href: "/products/ladies-suit-al-01-gray",
    },
    {
      id: 4,
      name: "Ladies suit AL-01",
      price: "PKR. 3,500",
      image: "/images/stitched/stiched4.jpeg",
      href: "/products/ladies-suit-al-01-beige",
    },
  ]

  const stitched2pcsSecond = [
    {
      id: 5,
      name: "Ladies suit AL-01",
      price: "PKR. 3,500",
      image: "/images/stitched/stiched5.jpeg",
      href: "/products/ladies-suit-al-01-black",
    },
    {
      id: 6,
      name: "Ladies suit AL-01",
      price: "PKR. 3,500",
      image: "/images/stitched/stiched6.jpeg",
      href: "/products/ladies-suit-al-01-purple",
    },
    {
      id: 7,
      name: "Ladies suit AL-01",
      price: "PKR. 3,500",
      image: "/images/stitched/stiched7.jpeg",
      href: "/products/ladies-suit-al-01-white",
    },
    {
      id: 8,
      name: "Ladies suit AL-01",
      price: "PKR. 3,500",
      image: "/images/stitched/stiched8.jpeg",
      href: "/products/ladies-suit-al-01-navy",
    },
  ]

  const newArrivals = [
    {
      id: 9,
      name: "Ladies suit AL-01",
      price: "PKR. 4,200",
      image: "/images/stitched/stiched9.jpeg",
      href: "/products/ladies-suit-al-01-lavender",
    },
    {
      id: 10,
      name: "Ladies suit AL-01",
      price: "PKR. 4,200",
      image: "/images/stitched/stiched10.jpeg",
      href: "/products/ladies-suit-al-01-pink",
    },
    {
      id: 11,
      name: "Ladies suit AL-01",
      price: "PKR. 4,200",
      image: "/images/stitched/stiched11.jpeg",
      href: "/products/ladies-suit-al-01-cream",
    },
    {
      id: 12,
      name: "Ladies suit AL-01",
      price: "PKR. 4,200",
      image: "/images/stitched/stiched12.jpeg",
      href: "/products/ladies-suit-al-01-mint",
    },
  ]

  return (
    <PageContainer>
      {/* First Stitched 2pcs Section */}
      <SectionHeader>
        <HeaderLine />
        <HeaderTitle>Stitched 2pcs</HeaderTitle>
      </SectionHeader>

      <ProductGrid>
        {stitched2pcsFirst.map((product) => (
          <ProductCard key={product.id} href={product.href}>
            <ProductImage src={product.image} alt={product.name} />
            <ProductInfo>
              <ProductName>{product.name}</ProductName>
              <ProductPrice>{product.price}</ProductPrice>
            </ProductInfo>
          </ProductCard>
        ))}
      </ProductGrid>

      {/* Second Stitched 2pcs Section */}
      <SectionHeader>
        <HeaderLine />
        <HeaderTitle>Stitched 3pcs</HeaderTitle>
      </SectionHeader>

      <ProductGrid>
        {stitched2pcsSecond.map((product) => (
          <ProductCard key={product.id} href={product.href}>
            <ProductImage src={product.image} alt={product.name} />
            <ProductInfo>
              <ProductName>{product.name}</ProductName>
              <ProductPrice>{product.price}</ProductPrice>
            </ProductInfo>
          </ProductCard>
        ))}
      </ProductGrid>

      {/* New Arrivals Section */}
      <NewArrivalsSection>
        <NewArrivalsHeader>NEW ARRIVALS</NewArrivalsHeader>

        <NewArrivalsGrid>
          {newArrivals.map((product) => (
            <ProductCard key={product.id} href={product.href}>
              <ProductImage src={product.image} alt={product.name} />
              <ProductInfo>
                <ProductName>{product.name}</ProductName>
                <ProductPrice>{product.price}</ProductPrice>
              </ProductInfo>
            </ProductCard>
          ))}
        </NewArrivalsGrid>
      </NewArrivalsSection>

      {/* Top Sales Section */}
      <TopSalesHeader>TOP SALES</TopSalesHeader>
    </PageContainer>
  )
}

