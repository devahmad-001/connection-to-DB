'use client'
import Image from "next/image"
import Link from "next/link"
import styled from "styled-components"

// Styled components
const Section = styled.section`
  width: 100%;
  padding: 3rem 1rem;
  
  @media (min-width: 768px) {
    padding: 3rem 2rem;
  }
`

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`

const Title = styled.h2`
  text-align: center;
  font-size: 1.5rem;
  font-weight: 500;
  color: #333;
  margin-bottom: 2rem;
`

const ProductGrid = styled.div`
  background-color: rgba(229, 231, 235, 0.7);
  padding: 1rem;
  border-radius: 0.5rem;
  
  @media (min-width: 768px) {
    padding: 1.5rem;
  }
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.75rem;
  
  @media (min-width: 768px) {
    grid-template-columns: repeat(4, 1fr);
    gap: 1rem;
  }
`

const ProductCard = styled(Link)`
  display: block;
  background-color: white;
  border-radius: 0.375rem;
  overflow: hidden;
  transition: transform 0.2s ease;
  text-decoration: none;
  
  &:hover {
    transform: scale(1.02);
  }
`

const ImageContainer = styled.div`
  position: relative;
  aspect-ratio: 3/4;
`

const ProductInfo = styled.div`
  padding: 0.75rem;
  text-align: center;
`

const ProductName = styled.h3`
  font-size: 0.875rem;
  font-weight: 500;
  color: #333;
`

const ProductPrice = styled.p`
  font-size: 0.875rem;
  color: #666;
  margin-top: 0.25rem;
`

export default function NewArrivalsSection() {
  const products = [
    {
      id: 1,
      name: "Pink Ensemble",
      price: "$89.99",
      image: "/images/home-page-imgs/5.png",
      href: "/products/pink-ensemble",
    },
    {
      id: 2,
      name: "Coral Outfit",
      price: "$79.99",
      image: "/images/home-page-imgs/6.png",
      href: "/products/coral-outfit",
    },
    {
      id: 3,
      name: "Cream Collection",
      price: "$94.99",
      image: "/images/home-page-imgs/7.png",
      href: "/products/cream-collection",
    },
    {
      id: 4,
      name: "Pastel Green Set",
      price: "$84.99",
      image: "/images/home-page-imgs/8.png",
      href: "/products/pastel-green-set",
    },
  ]

  return (
    <Section>
      <Container>
        <Title>NEW ARRIVALS</Title>

        <ProductGrid>
          <Grid>
            {products.map((product) => (
              <ProductCard key={product.id} href={product.href}>
                <ImageContainer>
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    style={{ objectFit: "cover" }}
                  />
                </ImageContainer>
                <ProductInfo>
                  <ProductName>{product.name}</ProductName>
                  <ProductPrice>{product.price}</ProductPrice>
                </ProductInfo>
              </ProductCard>
            ))}
          </Grid>
        </ProductGrid>
      </Container>
    </Section>
  )
}
