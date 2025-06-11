"use client"

import styled from "styled-components"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

// Styled Components
const SectionContainer = styled.section`
  max-width: 1200px;
  margin: 0 auto;
  padding: 3rem 1rem;
`

const SectionTitle = styled.h2`
  text-align: center;
  font-size: 1.75rem;
  font-weight: 500;
  color: #5a5a46;
  margin-bottom: 2rem;
`

const BrandsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  
  @media (min-width: 640px) {
    grid-template-columns: repeat(3, 1fr);
  }
  
  @media (min-width: 768px) {
    grid-template-columns: repeat(5, 1fr);
  }
`

const BrandCard = styled.div`
  background-color: #f9f9f9;
  border-radius: 4px;
  padding: 1.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 80px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  }
`

const BrandLogo = styled.img`
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
`

const ExploreMoreContainer = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: 1.5rem;
`

const ExploreMoreLink = styled(Link)`
  display: flex;
  align-items: center;
  font-size: 0.9rem;
  color: #5a5a46;
  text-decoration: none;
  transition: color 0.2s ease;
  
  &:hover {
    color: #000;
  }
  
  svg {
    margin-left: 0.25rem;
  }
`

// Main Component
export default function FeaturedBrandsSection() {
    const brands = [
        {
            id: 1,
            name: "FAIZA SAQLAIN",
            logo: "/images/brands logo/AZURE.png",
            href: "/brands/faiza-saqlain",
        },
        {
            id: 2,
            name: "HUE",
            logo: "/images/CROSS STITCH.png",
            href: "/brands/hue",
        },
        {
            id: 3,
            name: "KHAADI",
            logo: "/images/brands logo/ETHNIC.png",
            href: "/brands/khaadi",
        },
        {
            id: 4,
            name: "CROSS STITCH",
            logo: "/images/brands logo/FAIZA SAQLAIN.png",
            href: "/brands/cross-stitch",
        },
        {
            id: 5,
            name: "ETHNIC",
            logo: "/images/brands logo/HEMSTITCH.png",
            href: "/brands/ethnic",
        },
        {
            id: 6,
            name: "AZURE",
            logo: "/images/brands logo/HUE.png",
            href: "/brands/azure",
        },
        {
            id: 7,
            name: "MARIA B",
            logo: "/images/brands logo/KHADI.png",
            href: "/brands/maria-b",
        },
        {
            id: 8,
            name: "SANA SAFINAZ",
            logo: "/images/brands logo/MARIA B.png",
            href: "/brands/sana-safinaz",
        },
        {
            id: 9,
            name: "HEMSTITCH",
            logo: "/images/brands logo/NISHAT.png",
            href: "/brands/hemstitch",
        },
        {
            id: 10,
            name: "NISHAT",
            logo: "/images/brands logo/SANA SAFINAZ.png",
            href: "/brands/nishat",
        },
    ]

    return (
        <SectionContainer>
            <SectionTitle>Featured Designer Brands</SectionTitle>

            <BrandsGrid>
                {brands.map((brand) => (
                    <Link key={brand.id} href={brand.href} style={{ textDecoration: "none" }}>
                        <BrandCard>
                            <BrandLogo src={brand.logo} alt={brand.name} />
                        </BrandCard>
                    </Link>
                ))}
            </BrandsGrid>

            <ExploreMoreContainer>
                <ExploreMoreLink href="/brands">
                    Explore More <ArrowRight size={16} />
                </ExploreMoreLink>
            </ExploreMoreContainer>
        </SectionContainer>
    )
}
