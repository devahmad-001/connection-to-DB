"use client"

import { useState, useRef } from "react"
import styled from "styled-components"
import { ChevronLeft, ChevronRight } from "lucide-react"

// Styled Components
const CarouselContainer = styled.div`
  position: relative;
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
`

const CarouselTrack = styled.div`
  display: flex;
  overflow: hidden;
  position: relative;
  padding: 0.5rem 0;
`

const CarouselSlides = styled.div<{ transform: string }>`
  display: flex;
  transition: transform 0.5s ease;
  transform: ${(props) => props.transform};
`

const CategoryItem = styled.div`
  flex: 0 0 auto;
  width: 25%;
  padding: 0 0.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  
  @media (max-width: 768px) {
    width: 33.333%;
  }
  
  @media (max-width: 640px) {
    width: 50%;
  }
  
  @media (max-width: 480px) {
    width: 100%;
  }
`

const ImageContainer = styled.div`
  position: relative;
  width: 120px;
  height: 120px;
  border-radius: 50%;
  overflow: hidden;
  border: 4px solid #777;
  margin-bottom: 0.75rem;
  
  @media (min-width: 768px) {
    width: 140px;
    height: 140px;
  }
`

const CategoryImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`

const CategoryName = styled.h3`
  font-size: 0.9rem;
  font-weight: 600;
  color: #555;
  text-transform: uppercase;
  margin: 0 0 0.5rem;
`

const ShopNowButton = styled.button`
  background-color: #f0f0f0;
  border: 1px solid #ddd;
  border-radius: 15px;
  padding: 0.25rem 0.75rem;
  font-size: 0.7rem;
  color: #555;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background-color: #e0e0e0;
  }
`

const NavigationButton = styled.button<{ direction: "left" | "right" }>`
  position: absolute;
  top: 50%;
  ${(props) => (props.direction === "left" ? "left: 0;" : "right: 0;")}
  transform: translateY(-50%);
  background: transparent;
  border: none;
  color: #555;
  font-size: 2rem;
  cursor: pointer;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`

// Main Component
export default function CategoryCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [slideCount, setSlideCount] = useState(4)
  const trackRef = useRef<HTMLDivElement>(null)

  const categories = [
    {
      id: 1,
      name: "LONG SHIRT",
      image: "/placeholder.svg?height=140&width=140",
      href: "/categories/long-shirt",
    },
    {
      id: 2,
      name: "KURTA",
      image: "/placeholder.svg?height=140&width=140",
      href: "/categories/kurta",
    },
    {
      id: 3,
      name: "KAFTAN",
      image: "/placeholder.svg?height=140&width=140",
      href: "/categories/kaftan",
    },
    {
      id: 4,
      name: "SHALWAR KAMEEZ",
      image: "/placeholder.svg?height=140&width=140",
      href: "/categories/shalwar-kameez",
    },
    {
      id: 5,
      name: "SAREE",
      image: "/placeholder.svg?height=140&width=140",
      href: "/categories/saree",
    },
    {
      id: 6,
      name: "LEHENGA",
      image: "/placeholder.svg?height=140&width=140",
      href: "/categories/lehenga",
    },
  ]

  const getVisibleSlides = () => {
    if (typeof window === "undefined") return 4
    if (window.innerWidth <= 480) return 1
    if (window.innerWidth <= 640) return 2
    if (window.innerWidth <= 768) return 3
    return 4
  }

  const visibleSlides = getVisibleSlides()
  const maxIndex = Math.max(0, categories.length - visibleSlides)

  const nextSlide = () => {
    if (currentIndex < maxIndex) {
      setCurrentIndex(currentIndex + 1)
    }
  }

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }

  return (
    <CarouselContainer>
      <NavigationButton
        direction="left"
        onClick={prevSlide}
        disabled={currentIndex === 0}
        aria-label="Previous categories"
      >
        <ChevronLeft size={32} />
      </NavigationButton>

      <CarouselTrack ref={trackRef}>
        <CarouselSlides transform={`translateX(-${currentIndex * (100 / visibleSlides)}%)`}>
          {categories.map((category) => (
            <CategoryItem key={category.id}>
              <ImageContainer>
                <CategoryImage src={category.image || "/placeholder.svg"} alt={category.name} />
              </ImageContainer>
              <CategoryName>{category.name}</CategoryName>
              <a href={category.href} style={{ textDecoration: "none" }}>
                <ShopNowButton>SHOP NOW</ShopNowButton>
              </a>
            </CategoryItem>
          ))}
        </CarouselSlides>
      </CarouselTrack>

      <NavigationButton
        direction="right"
        onClick={nextSlide}
        disabled={currentIndex === maxIndex}
        aria-label="Next categories"
      >
        <ChevronRight size={32} />
      </NavigationButton>
    </CarouselContainer>
  )
}
