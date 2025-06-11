"use client"

import { useState } from "react"
import styled from "styled-components"
import { ChevronRight, ChevronDown, SlidersHorizontal } from "lucide-react"
import CategorySwiper from "@/components/homepage/swiper/Swiper"

// Styled Components
const PageContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem;
`

const HeaderSection = styled.div`
  margin-bottom: 1.5rem;
`

const CategoryLabel = styled.div`
  font-size: 0.8rem;
  color: #666;
  text-transform: uppercase;
  margin-bottom: 0.25rem;
`

const PageTitle = styled.h1`
  font-size: 1.75rem;
  font-weight: 500;
  color: #5a5a46;
  margin: 0 0 0.75rem;
`

const Description = styled.p`
  font-size: 0.8rem;
  line-height: 1.5;
  color: #666;
  margin-bottom: 1.5rem;
`

const FilterSection = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
`

// Using $active as a transient prop (won't be passed to the DOM)
const FilterButton = styled.button<{ $active?: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background-color: ${(props) => (props.$active ? "#5a5a5a" : "#f0f0f0")};
  color: ${(props) => (props.$active ? "white" : "#333")};
  border: none;
  border-radius: 4px;
  padding: 0.5rem 1rem;
  font-size: 0.8rem;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background-color: ${(props) => (props.$active ? "#4a4a4a" : "#e0e0e0")};
  }
`

const SortButton = styled(FilterButton)`
  margin-left: auto;
`

const CategorySection = styled.div`
  position: relative;
  margin-bottom: 2rem;
`

const CategoryHeader = styled.div`
  position: relative;
  text-align: center;
  margin-bottom: 1.5rem;
`

const CategoryLine = styled.div`
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 1px;
  background-color: #999;
  z-index: 1;
`

const CategoryTitle = styled.h2`
  display: inline-block;
  position: relative;
  z-index: 2;
  background-color: #5a5a5a;
  color: white;
  font-size: 1rem;
  font-weight: 500;
  padding: 0.5rem 2rem;
  margin: 0;
  text-transform: lowercase;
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
`

const ProductInfo = styled.div`
  padding: 0.75rem 0;
`

const ProductName = styled.h3`
  font-size: 0.85rem;
  font-weight: 500;
  color: #333;
  margin: 0 0 0.25rem;
`

const ProductPrice = styled.p`
  font-size: 0.8rem;
  color: #666;
  margin: 0 0 0.75rem;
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
export default function UnstitchedSuitPage() {
  const [activeFilter, setActiveFilter] = useState("Ready to Ship")

 

  const products = [
    {
      id: 1,
      name: "Classic Kameez",
      description: "Printed | Cambric",
      price: "Rs. 2,690",
      image: "/images/unstitched/unstitched2.jpeg",
    },
    {
      id: 2,
      name: "Deep Shoulder",
      description: "Turn Dyed Embroidered",
      price: "Rs. 5,490",
      image: "/images/unstitched/unstitched3.jpeg",
    },
    {
      id: 3,
      name: "Classic Kurta",
      description: "Printed | Cambric",
      price: "Rs. 3,290",
      image: "/images/unstitched/unstitched1.jpeg",
    },
  ]

  return (
    <PageContainer>
      <HeaderSection>
        <CategoryLabel>WOMEN'S</CategoryLabel>
        <PageTitle>Unstitched Suit</PageTitle>
        <Description>
          Elisha offers a vast selection of women's clothing to shop. Each season finds a careful assortment of clothing
          no matter the season. Trend-driven and classic pieces are available. Elisha is committed to helping shoppers
          be thir most stylish selves
        </Description>
      </HeaderSection>

      <FilterSection>
        <FilterButton>
          <SlidersHorizontal size={16} />
          Filter
        </FilterButton>
        <FilterButton $active={activeFilter === "Ready to Ship"}>Ready to Ship</FilterButton>
        <FilterButton>
          Size
          <ChevronDown size={16} />
        </FilterButton>
        <FilterButton>
          Price
          <ChevronDown size={16} />
        </FilterButton>
        <FilterButton>
          Discount
          <ChevronDown size={16} />
        </FilterButton>
        <SortButton>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M3 6H21M6 12H18M9 18H15"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Sort By
        </SortButton>
      </FilterSection>

      <CategorySection>
        <CategoryHeader>
          <CategoryLine />
          <CategoryTitle>categories</CategoryTitle>
        </CategoryHeader>

        <CategorySwiper/>
      </CategorySection>

      <ProductGrid>
        {products.map((product) => (
          <ProductCard key={product.id}>
            <ProductImageContainer>
              <ProductImage src={product.image} alt={product.name} />
            </ProductImageContainer>
            <ProductInfo>
              <ProductName>{product.name}</ProductName>
              <ProductPrice>{product.price}</ProductPrice>
              <BuyButton>Buy Now</BuyButton>
            </ProductInfo>
          </ProductCard>
        ))}
      </ProductGrid>
    </PageContainer>
  )
}

