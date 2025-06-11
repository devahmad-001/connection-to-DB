"use client"

import styled from "styled-components"
import Link from "next/link"
import { Facebook, Instagram, Youtube } from "lucide-react"

// Styled Components
const FooterContainer = styled.footer`
  background-color: #e8e1d6;
  padding: 3rem 1.5rem;
  color: #5a5a5a;
`

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  
  @media (min-width: 640px) {
    grid-template-columns: 1fr 1fr;
  }
  
  @media (min-width: 1024px) {
    grid-template-columns: 1fr 1.5fr 1.5fr 1fr;
    gap: 1rem;
  }
`

const LogoColumn = styled.div`
  display: flex;
  align-items: flex-start;
`

const Logo = styled.div`
  max-width: 120px;
`

const LogoImage = styled.img`
  width: 100%;
  height: auto;
`

const FooterColumn = styled.div`
  display: flex;
  flex-direction: column;
`

const ColumnTitle = styled.h3`
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 1.25rem;
  color: #5a5a5a;
`

const FooterLink = styled(Link)`
  color: #5a5a5a;
  text-decoration: none;
  margin-bottom: 0.75rem;
  font-size: 0.95rem;
  transition: color 0.2s ease;
  
  &:hover {
    color: #333;
  }
`

const ContactInfo = styled.div`
  margin-bottom: 0.75rem;
  font-size: 0.95rem;
`

const Divider = styled.div`
  width: 100px;
  height: 1px;
  background-color: #5a5a5a;
  margin: 1.5rem 0;
`

const SocialIcons = styled.div`
  display: flex;
  gap: 1.25rem;
  margin-top: 0.5rem;
`

const SocialIcon = styled(Link)`
  color: #5a5a5a;
  transition: color 0.2s ease;
  
  &:hover {
    color: #333;
  }
`

const CurrencySelector = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
`

const FlagIcon = styled.div`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  overflow: hidden;
`

const FlagImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`

// Main Component
export default function Footer() {
  return (
    <FooterContainer>
      <FooterContent>
        <LogoColumn>
          <Logo>
            <LogoImage src="/placeholder.svg?height=100&width=120" alt="Elisha Logo" />
          </Logo>
        </LogoColumn>

        <FooterColumn>
          <ColumnTitle>CUSTOMER SERVICES</ColumnTitle>
          <FooterLink href="/contact">Contact Us</FooterLink>
          <FooterLink href="/delivery">Delivery & Orders</FooterLink>
          <FooterLink href="/returns">Returns & Exchanges</FooterLink>
          <FooterLink href="/terms">Terms & Conditions</FooterLink>
          <FooterLink href="/privacy">Privacy Policy</FooterLink>
          <FooterLink href="/track-order">Track My Order</FooterLink>
          <FooterLink href="/payment">Payment Guides</FooterLink>
        </FooterColumn>

        <FooterColumn>
          <ColumnTitle>FOR ASSISTANCE</ColumnTitle>
          <ContactInfo>Whatsapp : 0322 6773534</ContactInfo>
          <ContactInfo>Email : elisha@gmail.com</ContactInfo>

          <Divider />

          <SocialIcons>
            <SocialIcon href="https://facebook.com" aria-label="Facebook">
              <Facebook size={24} />
            </SocialIcon>
            <SocialIcon href="https://tiktok.com" aria-label="TikTok">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M19.321 5.562C18.0715 4.35238 17.3441 2.70532 17.3 1H13.0223V16.0108C13.0223 16.0108 13.0223 16.0108 13.0223 16.0108C12.9876 16.9514 12.5937 17.8392 11.9223 18.5C11.2509 19.1608 10.3553 19.5401 9.41535 19.5603C7.44419 19.5603 5.83535 17.9622 5.83535 16.0108C5.83535 14.0595 7.44419 12.4514 9.41535 12.4514C9.83535 12.4514 10.2354 12.5216 10.6154 12.6622V8.28108C10.2249 8.22302 9.83015 8.19373 9.43535 8.19243C7.68903 8.18982 6.00125 8.83597 4.69535 10.0108C3.38945 11.1856 2.55868 12.8077 2.36535 14.5514C2.17202 16.295 2.63115 18.0446 3.65535 19.4514C4.67955 20.8581 6.19535 21.8108 7.91535 22.1514C9.63535 22.4919 11.4154 22.1919 12.9154 21.3108C14.4154 20.4297 15.5154 19.0297 16.0154 17.3919C16.0154 17.3919 16.0154 17.3919 16.0154 17.3919C16.1154 17.0514 16.1754 16.7108 16.2154 16.3514V8.89189C17.5354 9.83189 19.0554 10.3919 20.6954 10.3919V6.11189C20.2354 6.11189 19.7754 6.03189 19.3354 5.89189C19.3354 5.77189 19.3354 5.67189 19.3354 5.55189L19.321 5.562Z"
                  fill="currentColor"
                />
              </svg>
            </SocialIcon>
            <SocialIcon href="https://instagram.com" aria-label="Instagram">
              <Instagram size={24} />
            </SocialIcon>
            <SocialIcon href="https://youtube.com" aria-label="YouTube">
              <Youtube size={24} />
            </SocialIcon>
          </SocialIcons>
        </FooterColumn>

        <FooterColumn>
          <ColumnTitle>CURRANCY</ColumnTitle>
          <CurrencySelector>
            <FlagIcon>
              <FlagImage src="/placeholder.svg?height=24&width=24" alt="Pakistan Flag" />
            </FlagIcon>
            <span>PRK</span>
          </CurrencySelector>

          <ColumnTitle>COMPANY</ColumnTitle>
          <FooterLink href="/about">About us</FooterLink>
          <FooterLink href="/careers">Careers</FooterLink>
          <FooterLink href="/store-locator">Store locator</FooterLink>
          <FooterLink href="/store-addresses">Store addresses</FooterLink>
        </FooterColumn>
      </FooterContent>
    </FooterContainer>
  )
}
