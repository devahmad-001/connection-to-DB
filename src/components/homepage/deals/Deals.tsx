"use client"

import styled from "styled-components"
import Link from "next/link"

// Styled Components
const SectionContainer = styled.section`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
`

const SectionHeader = styled.div`
  position: relative;
  text-align: center;
  margin-bottom: 2rem;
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
  background-color: #4a4a4a;
  color: white;
  font-size: 1.1rem;
  font-weight: 500;
  padding: 0.5rem 1.5rem;
  margin: 0;
  text-transform: uppercase;
`

const CategoryGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  margin-bottom: 2rem;
  
  @media (min-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
  }
`

const CategoryCard = styled(Link)`
  display: block;
  text-decoration: none;
  color: inherit;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`

const ImageContainer = styled.div`
  position: relative;
  width: 100%;
  height: 0;
  padding-bottom: 133%; /* 3:4 aspect ratio */
  overflow: hidden;
`

const CategoryImage = styled.img`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
  
  ${CategoryCard}:hover & {
    transform: scale(1.03);
  }
`

const CategoryInfo = styled.div`
  padding: 1rem 0;
  text-align: center;
`

const BrandName = styled.h3`
  font-size: 1.1rem;
  font-weight: 500;
  margin: 0 0 0.25rem;
`

const DiscountText = styled.p`
  font-size: 0.9rem;
  margin: 0;
  
  span {
    font-weight: 600;
  }
`

const MonochromeContainer = styled.div`
  margin-bottom: 2rem;
`

const MonochromeLink = styled(Link)`
  display: block;
  position: relative;
  text-decoration: none;
`

const MonochromeImage = styled.img`
  width: 100%;
  height: auto;
  display: block;
`

// Main Component
export default function DealsByCategory() {
  const categories = [
    {
      id: 1,
      brand: "Serika Premium",
      discount: "60%",
      image: "/images/about-us-imgs/mid 1.png",
      href: "/brands/serika-premium",
    },
    {
      id: 2,
      brand: "Al-Harir Apparel",
      discount: "40%",
      image: "/images/about-us-imgs/mid 2.png",
      href: "/brands/al-harir-apparel",
    },
    {
      id: 3,
      brand: "Inayat",
      discount: "30%",
      image: "/images/about-us-imgs/mid 1.png",
      href: "/brands/inayat",
    },
  ]

  return (
    <SectionContainer>
      {/* Deals By Category Section */}
      <SectionHeader>
        <HeaderLine />
        <HeaderTitle>Deals By Category</HeaderTitle>
      </SectionHeader>

      <CategoryGrid>
        {categories.map((category) => (
          <CategoryCard key={category.id} href={category.href}>
            <ImageContainer>
              <CategoryImage src={category.image || "/placeholder.svg"} alt={category.brand} />
            </ImageContainer>
            <CategoryInfo>
              <BrandName>{category.brand}</BrandName>
              <DiscountText>
                upto <span>{category.discount}</span> off
              </DiscountText>
            </CategoryInfo>
          </CategoryCard>
        ))}
      </CategoryGrid>

      {/* Monochrome Banner */}
      <MonochromeContainer>
        <MonochromeLink href="/collections/monochrome">
          <MonochromeImage src="/images/about-us-imgs/body.jpg" alt="Monochrome Collection" />
        </MonochromeLink>
      </MonochromeContainer>

      {/* Pret Styles Section */}
      <SectionHeader>
        <HeaderLine />
        <HeaderTitle>Pret Styles</HeaderTitle>
      </SectionHeader>
    </SectionContainer>
  )
}
