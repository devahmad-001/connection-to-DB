"use client"

import { useState, useRef, useEffect } from "react"
import styled from "styled-components"
import { ChevronLeft, ChevronRight } from "lucide-react"

// Styled Components
const SwiperContainer = styled.div`
  position: relative;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 0;
`

const DiscountBanner = styled.div`
  position: relative;
  text-align: center;
  margin-bottom: 2rem;
`

const DiscountText = styled.div`
  display: inline-block;
  background-color: #4b4b4b;
  color: #f0d9b5;
  font-size: 1.5rem;
  font-weight: bold;
  padding: 0.5rem 1.5rem;
  position: relative;
  z-index: 2;
`

const Line = styled.div`
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 1px;
  background-color: #777;
  z-index: 1;
`

const SwiperWrapper = styled.div`
  display: flex;
  overflow: hidden;
  position: relative;
  width: 100%;
`

const SwiperSlides = styled.div<{ transform: string }>`
  display: flex;
  transition: transform 0.5s ease;
  transform: ${(props) => props.transform};
`

const Slide = styled.div`
  flex: 0 0 auto;
  width: 100%;
  padding: 0 0.5rem;
  
  @media (min-width: 640px) {
    width: 50%;
  }
  
  @media (min-width: 768px) {
    width: 33.333%;
  }
  
  @media (min-width: 1024px) {
    width: 25%;
  }
`

const CategoryItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`

const ImageContainer = styled.div`
  position: relative;
  width: 160px;
  height: 160px;
  border-radius: 50%;
  overflow: hidden;
  border: 8px solid #5a5a5a;
  margin-bottom: 1rem;
  
  @media (min-width: 768px) {
    width: 180px;
    height: 180px;
  }
`

const CategoryImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`

const CategoryTitle = styled.h3`
  font-size: 1rem;
  font-weight: 600;
  color: #5a5a5a;
  text-transform: uppercase;
  margin-top: 0.5rem;
`

const NavigationButton = styled.button<{ direction: "left" | "right" }>`
  position: absolute;
  top: 50%;
  ${(props) => (props.direction === "left" ? "left: -1rem;" : "right: -1rem;")}
  transform: translateY(-50%);
  background: transparent;
  border: none;
  color: #5a5a5a;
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
  
  @media (min-width: 768px) {
    ${(props) => (props.direction === "left" ? "left: -2rem;" : "right: -2rem;")}
  }
`

// Main Component
export default function CategorySwiper() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [slideCount, setSlideCount] = useState(4)
  const [visibleSlides, setVisibleSlides] = useState(4)
  const containerRef = useRef<HTMLDivElement>(null)

  const categories = [
    {
      id: 1,
      title: "UNIVERSITY WEAR",
      image: "/images/about-us-imgs/Testominal1.png",
    },
    {
      id: 2,
      title: "SHADDI BAYA WEAR",
      image: "/images/about-us-imgs/Testominal2.png",
    },
    {
      id: 3,
      title: "ABAYAS",
      image: "/images/about-us-imgs/Testominal3.png",
    },
    {
      id: 4,
      title: "DESI WEAR",
      image: "/images/about-us-imgs/Testominal2.png",
    },
    {
      id: 5,
      title: "CASUAL WEAR",
      image: "/images/about-us-imgs/Testominal1.png",
    },
    {
      id: 6,
      title: "FORMAL WEAR",
      image: "/images/about-us-imgs/Testominal3.png",
    },
  ]

  useEffect(() => {
    const updateVisibleSlides = () => {
      if (window.innerWidth >= 1024) {
        setVisibleSlides(4)
      } else if (window.innerWidth >= 768) {
        setVisibleSlides(3)
      } else if (window.innerWidth >= 640) {
        setVisibleSlides(2)
      } else {
        setVisibleSlides(1)
      }
    }

    updateVisibleSlides()
    window.addEventListener("resize", updateVisibleSlides)

    return () => {
      window.removeEventListener("resize", updateVisibleSlides)
    }
  }, [])

  useEffect(() => {
    setSlideCount(Math.max(0, categories.length - visibleSlides))
  }, [categories.length, visibleSlides])

  const nextSlide = () => {
    if (currentIndex < slideCount) {
      setCurrentIndex(currentIndex + 1)
    }
  }

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }

  return (
    <SwiperContainer ref={containerRef}>
      <DiscountBanner>
        <Line />
        <DiscountText>50 % OFF</DiscountText>
      </DiscountBanner>

      <NavigationButton direction="left" onClick={prevSlide} disabled={currentIndex === 0} aria-label="Previous slide">
        <ChevronLeft size={36} />
      </NavigationButton>

      <SwiperWrapper>
        <SwiperSlides transform={`translateX(-${currentIndex * (100 / visibleSlides)}%)`}>
          {categories.map((category) => (
            <Slide key={category.id}>
              <CategoryItem>
                <ImageContainer>
                  <CategoryImage src={category.image || "/placeholder.svg"} alt={category.title} />
                </ImageContainer>
                <CategoryTitle>{category.title}</CategoryTitle>
              </CategoryItem>
            </Slide>
          ))}
        </SwiperSlides>
      </SwiperWrapper>

      <NavigationButton
        direction="right"
        onClick={nextSlide}
        disabled={currentIndex === slideCount}
        aria-label="Next slide"
      >
        <ChevronRight size={36} />
      </NavigationButton>
    </SwiperContainer>
  )
}
