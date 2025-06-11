"use client"

import { useState } from "react"
import styled from "styled-components"
import { ChevronLeft, ChevronRight, ShoppingCart } from "lucide-react"

// Styled Components
const PageContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem;
`

const TopHeader = styled.div`
  text-align: center;
  margin-bottom: 1.5rem;
`

const Title = styled.h1`
  font-size: 1.5rem;
  font-weight: 500;
  color: #333;
  margin-bottom: 0.5rem;
`

const Description = styled.p`
  font-size: 0.8rem;
  color: #666;
  max-width: 800px;
  margin: 0 auto;
  line-height: 1.4;
`

const FilterContainer = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
`

const FilterButton = styled.button<{ active?: boolean }>`
  background-color: ${(props) => (props.active ? "#5a5a5a" : "#f0e6dd")};
  color: ${(props) => (props.active ? "white" : "#5a5a5a")};
  border: none;
  border-radius: 20px;
  padding: 0.4rem 1rem;
  font-size: 0.8rem;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background-color: ${(props) => (props.active ? "#4a4a4a" : "#e5dbd2")};
  }
`



const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  margin-bottom: 2rem;
  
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
  font-size: 0.9rem;
  font-weight: 500;
  color: #333;
  margin: 0 0 0.25rem;
`

const ProductPrice = styled.p`
  font-size: 0.85rem;
  color: #666;
  margin: 0 0 0.75rem;
`

const ButtonContainer = styled.div`
  display: flex;
  gap: 0.5rem;
`

const ActionButton = styled.button<{ primary?: boolean }>`
  background-color: ${(props) => (props.primary ? "#5a5a5a" : "white")};
  color: ${(props) => (props.primary ? "white" : "#5a5a5a")};
  border: 1px solid #5a5a5a;
  border-radius: 20px;
  padding: 0.3rem 0.75rem;
  font-size: 0.7rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.25rem;
  transition: all 0.2s ease;
  
  &:hover {
    background-color: ${(props) => (props.primary ? "#4a4a4a" : "#f5f5f5")};
  }
`

// Main Component
export default function TopSalesPage() {
  const [activeFilter, setActiveFilter] = useState("All")
  const [currentCategoryIndex, setCurrentCategoryIndex] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)

  const filters = ["All", "Stitched", "New", "Pink", "Discount", "Sort By"]

  const categories = [
    {
      id: 1,
      name: "UNIVERSITY WEAR",
      image: "/images/stitched/stiched1.jpeg",
    },
    {
      id: 2,
      name: "DESI WEAR",
      image: "/images/stitched/stiched2.jpeg",
    },
    {
      id: 3,
      name: "SHADDI BAYA WEAR",
      image: "/images/stitched/stiched3.jpeg",
    },
    {
      id: 4,
      name: "ABAYAS",
      image: "/images/stitched/stiched4.jpeg",
    },
    {
      id: 5,
      name: "CASUAL WEAR",
      image: "/images/stitched/stiched5.jpeg",
    },
  ]

  const products = [
    {
      id: 1,
      name: "Pink Embroidered Kurta",
      price: "Rs. 3,500",
      image: "/images/stitched/stiched6.jpeg",
    },
    {
      id: 2,
      name: "Mustard Patterned Outfit",
      price: "Rs. 4,200",
      image: "/images/stitched/stiched7.jpeg",
    },
    {
      id: 3,
      name: "Black & White Printed Set",
      price: "Rs. 3,800",
      image: "/images/stitched/stiched8.jpeg",
    },
    {
      id: 4,
      name: "Navy Blue Embroidered Top",
      price: "Rs. 2,900",
      image: "/images/stitched/stiched9.jpeg",
    },
    {
      id: 5,
      name: "Teal Green Casual Set",
      price: "Rs. 3,600",
      image: "/images/stitched/stiched10.jpeg",
    },
    {
      id: 6,
      name: "Orange Embroidered Kurta",
      price: "Rs. 3,200",
      image: "/images/stitched/stiched11.jpeg",
    },
    {
      id: 7,
      name: "Pink Floral Collection",
      price: "Rs. 4,500",
      image: "/images/stitched/stiched12.jpeg",
    },
    {
      id: 8,
      name: "Mustard Traditional Set",
      price: "Rs. 5,200",
      image: "/images/stitched/stiched3.jpeg",
    },
    {
      id: 9,
      name: "Black Printed Ensemble",
      price: "Rs. 4,800",
      image: "/images/stitched/stiched4.jpeg",
    },
  ]

 
 

  return (
    <PageContainer>
      <TopHeader>
        <Title>Top Sales</Title>
        <Description>
          Elisha offers a vast collection of women's clothing to shop. Each season finds a careful assortment of
          clothing no matter the season. Trend-driven and classic pieces are available. Elisha is committed to helping
          shoppers be thir most stylish selves
        </Description>
      </TopHeader>

      <FilterContainer>
        {filters.map((filter) => (
          <FilterButton key={filter} active={activeFilter === filter} onClick={() => setActiveFilter(filter)}>
            {filter}
          </FilterButton>
        ))}
      </FilterContainer>
{/* ededjkjehdkwjedkjwekjwdjke */}

      <ProductGrid>
        {products.map((product) => (
          <ProductCard key={product.id}>
            <ProductImageContainer>
              <ProductImage src={product.image} alt={product.name} />
            </ProductImageContainer>
            <ProductInfo>
              <ProductName>{product.name}</ProductName>
              <ProductPrice>{product.price}</ProductPrice>
              <ButtonContainer>
                <ActionButton>
                  <ShoppingCart size={14} />
                  Add to Cart
                </ActionButton>
                <ActionButton primary>Buy Now</ActionButton>
              </ButtonContainer>
            </ProductInfo>
          </ProductCard>
        ))}
      </ProductGrid>

      
    </PageContainer>
  )
}
