"use client"

import styled from "styled-components"
import Link from "next/link"

// Styled Components
const PageContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem;
`

const Breadcrumbs = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 0.5rem;
  font-size: 0.8rem;
  color: #666;
`

const BreadcrumbLink = styled(Link)`
  color: #666;
  text-decoration: none;
  
  &:hover {
    text-decoration: underline;
  }
`

const BreadcrumbSeparator = styled.span`
  margin: 0 0.25rem;
`

const CurrentPage = styled.span`
  color: #666;
  font-weight: 500;
`

const MainHeading = styled.h1`
  font-size: 1.75rem;
  font-weight: 600;
  color: #4a4a4a;
  margin: 0 0 0.75rem;
  text-transform: uppercase;
`

const Description = styled.p`
  font-size: 0.9rem;
  line-height: 1.5;
  color: #666;
  margin-bottom: 1.5rem;
  max-width: 900px;
`

const SectionHeading = styled.h2`
  font-size: 1.25rem;
  font-weight: 500;
  color: #4a4a4a;
  text-align: center;
  text-transform: uppercase;
  margin: 2rem 0 1.5rem;
  position: relative;
  
  &:after {
    content: '';
    display: block;
    width: 100px;
    height: 1px;
    background-color: #ddd;
    margin: 0.75rem auto 0;
  }
`

const NewArrivalsHeading = styled(SectionHeading)`
  position: relative;
  text-align: center;
  margin: 3rem 0 1.5rem;
  
  &:before, &:after {
    content: '';
    position: absolute;
    top: 50%;
    height: 1px;
    background-color: #999;
  }
  
  &:before {
    left: 0;
    right: 55%;
  }
  
  &:after {
    left: 55%;
    right: 0;
  }
`

const HeadingText = styled.span`
  position: relative;
  background-color: white;
  padding: 0 1rem;
  z-index: 1;
`

const CategoryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-bottom: 2rem;
  
  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`

const CategoryCard = styled(Link)`
  position: relative;
  display: block;
  text-decoration: none;
  color: inherit;
  background-color: #f9f3ee;
  border-radius: 4px;
  overflow: hidden;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`

const CategoryImage = styled.img`
  width: 100%;
  height: auto;
  display: block;
  object-fit: cover;
`

const CategoryInfo = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 1rem;
  background-color: rgba(255, 255, 255, 0.8);
`

const CategoryName = styled.h3`
  font-size: 1rem;
  font-weight: 500;
  margin: 0;
`

const CategoryDescription = styled.p`
  font-size: 0.8rem;
  margin: 0.25rem 0 0;
  color: #666;
`

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  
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
  padding: 0.75rem 0;
`

const ProductName = styled.h3`
  font-size: 0.9rem;
  font-weight: 500;
  margin: 0 0 0.25rem;
`

const ProductPrice = styled.p`
  font-size: 0.85rem;
  color: #666;
  margin: 0;
`

const NewArrivalsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 1rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`

const FeaturedNewArrival = styled(Link)`
  display: block;
  text-decoration: none;
  color: inherit;
`

const FeaturedImage = styled.img`
  width: 100%;
  height: auto;
  display: block;
  aspect-ratio: 3/4;
  object-fit: cover;
`

const SmallNewArrivalsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`

// Main Component
export default function WomensCategoryPage() {
  const categories = [
    {
      id: 1,
      name: "UNIVERSITY WEAR",
      description: "Casual styles for campus life",
      image: "/images/women/model5.avif",
      href: "/categories/university-wear",
    },
    {
      id: 2,
      name: "SHADDI BAYA WEAR",
      description: "Elegant attire for special occasions",
      image: "/images/women/model4.avif",
      href: "/categories/shaddi-baya-wear",
    },
  ]

  const products = [
    {
      id: 1,
      name: "Blue Embroidered Kurta",
      price: "Rs. 3,500",
      image: "/images/women/model6.avif",
      href: "/products/blue-embroidered-kurta",
    },
    {
      id: 2,
      name: "Teal Green Casual Set",
      price: "Rs. 4,200",
      image: "/images/women/model7.avif",
      href: "/products/teal-green-casual-set",
    },
    {
      id: 3,
      name: "Mustard Embroidered Top",
      price: "Rs. 2,800",
      image: "/images/women/model8.avif",
      href: "/products/mustard-embroidered-top",
    },
  ]

  const newArrivals = [
    {
      id: 1,
      name: "Blue Printed Kurta Set",
      price: "Rs. 5,500",
      image: "/images/women/model9.avif",
      href: "/products/blue-printed-kurta-set",
      featured: true,
    },
    {
      id: 2,
      name: "Green Checkered Outfit",
      price: "Rs. 4,800",
      image: "/images/women/model10.avif",
      href: "/products/green-checkered-outfit",
    },
    {
      id: 3,
      name: "Pink Floral Collection",
      price: "Rs. 6,200",
      image: "/images/women/model11.avif",
      href: "/products/pink-floral-collection",
    },
    {
      id: 4,
      name: "Purple Embroidered Set",
      price: "Rs. 5,900",
      image: "/images/women/model12.avif",
      href: "/products/purple-embroidered-set",
    },
  ]

  const featuredNewArrival = newArrivals.find((item) => item.featured)
  const regularNewArrivals = newArrivals.filter((item) => !item.featured)

  return (
    <PageContainer>
      <Breadcrumbs>
        <BreadcrumbLink href="/">HOME</BreadcrumbLink>
        <BreadcrumbSeparator>/</BreadcrumbSeparator>
        <CurrentPage>WOMEN</CurrentPage>
      </Breadcrumbs>

      <MainHeading>WOMENS</MainHeading>

      <Description>
        Elisha offers a vast selection of women's clothing to shop. Each season finds a careful assortment of clothing
        no matter the season. Trend-driven and classic pieces are available. Elisha is committed to helping shoppers be
        thir most stylish selves
      </Description>

      <SectionHeading>CATEGORIES</SectionHeading>

      <CategoryGrid>
        {categories.map((category) => (
          <CategoryCard key={category.id} href={category.href}>
            <CategoryImage src={category.image} alt={category.name} />
            <CategoryInfo>
              <CategoryName>{category.name}</CategoryName>
              <CategoryDescription>{category.description}</CategoryDescription>
            </CategoryInfo>
          </CategoryCard>
        ))}
      </CategoryGrid>

      <ProductGrid>
        {products.map((product) => (
          <ProductCard key={product.id} href={product.href}>
            <ProductImage src={product.image} alt={product.name} />
            <ProductInfo>
              <ProductName>{product.name}</ProductName>
              <ProductPrice>{product.price}</ProductPrice>
            </ProductInfo>
          </ProductCard>
        ))}
      </ProductGrid>

      <NewArrivalsHeading>
        <HeadingText>NEW ARRIVALS</HeadingText>
      </NewArrivalsHeading>

      <NewArrivalsGrid>
        {featuredNewArrival && (
          <FeaturedNewArrival href={featuredNewArrival.href}>
            <FeaturedImage src={featuredNewArrival.image} alt={featuredNewArrival.name} />
            <ProductInfo>
              <ProductName>{featuredNewArrival.name}</ProductName>
              <ProductPrice>{featuredNewArrival.price}</ProductPrice>
            </ProductInfo>
          </FeaturedNewArrival>
        )}

        <SmallNewArrivalsGrid>
          {regularNewArrivals.map((product) => (
            <ProductCard key={product.id} href={product.href}>
              <ProductImage src={product.image} alt={product.name} />
              <ProductInfo>
                <ProductName>{product.name}</ProductName>
                <ProductPrice>{product.price}</ProductPrice>
              </ProductInfo>
            </ProductCard>
          ))}
        </SmallNewArrivalsGrid>
      </NewArrivalsGrid>
    </PageContainer>
  )
}

