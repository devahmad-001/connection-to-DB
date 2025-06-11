"use client"

import { useState } from "react"
import Link from "next/link"
import styled from "styled-components"
import { Search, User, ShoppingBag, Menu, X } from "lucide-react"
import Image from "next/image"

const NavContainer = styled.nav`
  display: flex;
  flex-direction: column;
  width: 100%;
  background-color: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 0;
  z-index: 1000;
`

const TopNav = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  
  @media (max-width: 768px) {
    padding: 1rem;
  }
`

const LogoContainer = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  
  @media (max-width: 768px) {
    justify-content: flex-start;
  }
`

const IconsContainer = styled.div`
  display: flex;
  gap: 1.5rem;
  align-items: center;
`

const IconButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
  
  &:hover {
    opacity: 0.7;
  }
`

const BottomNav = styled.div`
  display: flex;
  justify-content: center;
  /* border-top: 1px solid #f0f0f0; */
  
  @media (max-width: 768px) {
    display: none;
  }
`

const MobileMenu = styled.div<{ isOpen: boolean }>`
  display: none;
  
  @media (max-width: 768px) {
    display: ${({ isOpen }) => (isOpen ? "flex" : "none")};
    flex-direction: column;
    width: 100%;
    background-color: white;
    position: absolute;
    top: 100%;
    left: 0;
    padding: 1rem 0;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  }
`

const NavLinks = styled.ul`
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`

const NavItem = styled.li`
  margin: 0;
  padding: 0;
`

const NavLink = styled(Link)`
  display: block;
  padding: 1rem 1.5rem;
  color: #333;
  text-decoration: none;
  font-size: 1rem;
  transition: color 0.3s ease;
  
  &:hover {
    color: #888;
  }
  
  @media (max-width: 768px) {
    padding: 1rem 2rem;
    border-bottom: 1px solid #f0f0f0;
  }
`

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  
  @media (max-width: 768px) {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <NavContainer>
      <TopNav>
        <MobileMenuButton onClick={toggleMenu}>{isMenuOpen ? <X size={24} /> : <Menu size={24} />}</MobileMenuButton>

        <LogoContainer>
          <Link href="/">
            <Image src="/imgs/images.png" alt="Elisha Logo" width={100} height={40} style={{ objectFit: "contain" }} />
          </Link>
        </LogoContainer>

        <IconsContainer>
          <IconButton aria-label="Search">
            <Search size={24} />
          </IconButton>
          <IconButton aria-label="Account">
            <User size={24} />
          </IconButton>
          <IconButton aria-label="Cart">
            <ShoppingBag size={24} />
          </IconButton>
        </IconsContainer>
      </TopNav>

      <BottomNav>
        <NavLinks>
          <NavItem>
            <NavLink href="/">Home</NavLink>
          </NavItem>
          <NavItem>
            <NavLink href="/women">Women</NavLink>
          </NavItem>
          <NavItem>
            <NavLink href="/stitched">Stitched</NavLink>
          </NavItem>
          <NavItem>
            <NavLink href="/un-stitched">Unstitched</NavLink>
          </NavItem>
          <NavItem>
            <NavLink href="/top-sales">Top Sales</NavLink>
          </NavItem>
          <NavItem>
            <NavLink href="/about-us">About us</NavLink>
          </NavItem>
          <NavItem>
            <NavLink href="/contact-us">Contact us</NavLink>
          </NavItem>
        </NavLinks>
      </BottomNav>

      <MobileMenu isOpen={isMenuOpen}>
        <NavLinks>
          <NavItem>
            <NavLink href="/">Home</NavLink>
          </NavItem>
          <NavItem>
            <NavLink href="/women">Women</NavLink>
          </NavItem>
          <NavItem>
            <NavLink href="/stitched">Stitched</NavLink>
          </NavItem>
          <NavItem>
            <NavLink href="/unstitched">Unstitched</NavLink>
          </NavItem>
          <NavItem>
            <NavLink href="/top-sales">Top Sales</NavLink>
          </NavItem>
          <NavItem>
            <NavLink href="/about-us">About us</NavLink>
          </NavItem>
          <NavItem>
            <NavLink href="/contact-us">Contact us</NavLink>
          </NavItem>
        </NavLinks>
      </MobileMenu>
    </NavContainer>
  )
}

export default Navbar
