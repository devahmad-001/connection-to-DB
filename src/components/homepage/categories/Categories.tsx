"use client"
import styled from "styled-components"
import Image from "next/image"
import { createGlobalStyle } from "styled-components"

const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  
  body {
    font-family: 'Helvetica Neue', Arial, sans-serif;
    color: #333;
  }
`

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 15px;
`

const HeroBanner = styled.div`
  position: relative;
  width: 100%;
  height: 500px;
  margin-bottom: 30px;
  
  @media (max-width: 768px) {
    height: 400px;
  }
  
  @media (max-width: 480px) {
    height: 300px;
  }
`

const HeroImage = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
`

const HeroContent = styled.div`
  position: absolute;
  bottom: 50px;
  left: 30px;
  color: white;
  
  @media (max-width: 768px) {
    bottom: 30px;
    left: 20px;
  }
`

const HeroSubtitle = styled.p`
  font-size: 14px;
  letter-spacing: 2px;
  margin-bottom: 5px;
  
  @media (max-width: 480px) {
    font-size: 12px;
  }
`

const HeroTitle = styled.h1`
  font-size: 42px;
  font-weight: 300;
  margin-bottom: 20px;
  
  @media (max-width: 768px) {
    font-size: 36px;
  }
  
  @media (max-width: 480px) {
    font-size: 28px;
  }
`

const ShopNowButton = styled.button`
  background-color: white;
  color: #333;
  border: none;
  padding: 8px 20px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: #f0f0f0;
  }
`

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 40px;
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`

const ProductCard = styled.div`
  position: relative;
`

const ProductImage = styled.div`
  position: relative;
  width: 100%;
  height: 350px;
  
  @media (max-width: 768px) {
    height: 300px;
  }
`

const ProductInfo = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
`

const ProductCode = styled.span`
  font-size: 14px;
  color: #666;
`

const ProductPrice = styled.span`
  font-size: 14px;
  font-weight: 500;
`

const ShopByTypeSection = styled.div`
  text-align: center;
  margin-bottom: 40px;
`

const SectionTitle = styled.div`
  position: relative;
  text-align: center;
  margin-bottom: 30px;
  
  &:before, &:after {
    content: "";
    display: inline-block;
    width: 100px;
    height: 1px;
    background: #ccc;
    margin: 0 15px;
    vertical-align: middle;
    
    @media (max-width: 480px) {
      width: 50px;
    }
  }
  
  h2 {
    display: inline-block;
    font-size: 18px;
    font-weight: 400;
    letter-spacing: 1px;
    background: #333;
    color: white;
    padding: 8px 15px;
  }
`

const CategoryGrid = styled.div`
  display: flex;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
`

const CategoryItem = styled.div`
  text-align: center;
`

const CategoryCircle = styled.div`
  width: 100px;
  height: 100px;
  border-radius: 50%;
  overflow: hidden;
  position: relative;
  margin-bottom: 10px;
  border: 5px solid grey;
  
  @media (max-width: 480px) {
    width: 80px;
    height: 80px;
  }
`

const CategoryName = styled.div`
  font-size: 14px;
  margin-bottom: 5px;
  font-weight: 500;
`

const ShopNowLink = styled.a`
  font-size: 12px;
  color: #666;
  text-decoration: none;
  border-bottom: 1px solid #ccc;
  padding-bottom: 2px;
  
  &:hover {
    color: #333;
    border-color: #333;
  }
`
export default function Categories() {

    const products = [
        { id: 1, code: "ZZ23-1A", price: "Rs.7,570", image: "/images/home-page-imgs/1.png" },
        { id: 2, code: "BL3-GD", price: "Rs.9,080", image: "/images/home-page-imgs/2.png" },
        { id: 3, code: "ZZ23-5B", price: "Rs.8,820", image: "/images/home-page-imgs/3.png" },
    ]

    const categories = [
        { id: 1, name: "SILK", image: "/images/home-page-imgs/Rectangle 1.png" },
        { id: 2, name: "COTTON NET", image: "/images/home-page-imgs/Rectangle 2.png" },
        { id: 3, name: "ORGANZA", image: "/images/home-page-imgs/Rectangle 3.png" },
        { id: 4, name: "LAWN", image: "/images/home-page-imgs/Rectangle 4.png" },
    ]


    return (
        <>
            <GlobalStyle />
            <Container>
                <HeroBanner>
                    <HeroImage>
                        <Image
                            src="/images/home-page-imgs/home.png"
                            alt="New Arrivals"
                            fill
                            style={{ objectFit: "cover" }}
                            priority
                        />
                    </HeroImage>
                    <HeroContent>
                        <HeroSubtitle>SUMMER | LIMITED</HeroSubtitle>
                        <HeroTitle>New Arrivals</HeroTitle>
                        <ShopNowButton>Shop now</ShopNowButton>
                    </HeroContent>
                </HeroBanner>

                <ProductGrid>
                    {products.map((product) => (
                        <ProductCard key={product.id}>
                            <ProductImage>
                                <Image
                                    src={product.image || "/images/home-page-imgs/1.png"}
                                    alt={product.code}
                                    fill
                                    style={{ objectFit: "cover" }}
                                />
                            </ProductImage>
                            <ProductInfo>
                                <ProductCode>{product.code}</ProductCode>
                                <ProductPrice>{product.price}</ProductPrice>
                            </ProductInfo>
                        </ProductCard>
                    ))}
                </ProductGrid>

                <ShopByTypeSection>
                    <SectionTitle>
                        <h2>SHOP BY TYPE</h2>
                    </SectionTitle>

                    <CategoryGrid>
                        {categories.map((category) => (
                            <CategoryItem key={category.id}>
                                <CategoryCircle>
                                    <Image
                                        src={category.image || "/placeholder.svg"}
                                        alt={category.name}
                                        fill
                                        style={{ objectFit: "cover" }}
                                    />
                                </CategoryCircle>
                                <CategoryName>{category.name}</CategoryName>
                                <ShopNowLink href="#">shop now</ShopNowLink>
                            </CategoryItem>
                        ))}
                    </CategoryGrid>
                </ShopByTypeSection>
            </Container>
        </>
    )
}
