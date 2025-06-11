"use client"

import styled from "styled-components"
import { Facebook, Twitter, Instagram } from "lucide-react"

// Styled Components
const ContactContainer = styled.div`
  display: flex;
  max-width: 900px;
  margin: 0 auto;
  padding: 2rem 1rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    gap: 2rem;
  }
`

const LogoContainer = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding-right: 2rem;
  
  @media (max-width: 768px) {
    padding-right: 0;
  }
`

const Logo = styled.div`
  max-width: 130px;
`

const LogoImage = styled.img`
  width: 100%;
  height: auto;
`

const FormContainer = styled.div`
  flex: 2;
  padding-left: 2rem;
  border-left: 1px solid #e0e0e0;
  
  @media (max-width: 768px) {
    padding-left: 0;
    border-left: none;
    width: 100%;
    max-width: 400px;
  }
`

const FormTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 500;
  color: #5a5a46;
  margin: 0 0 1.5rem;
`

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
`

const Input = styled.input`
  border: none;
  border-bottom: 1px solid #ccc;
  padding: 0.5rem 0;
  font-size: 0.9rem;
  outline: none;
  transition: border-color 0.3s ease;
  
  &:focus {
    border-color: #5a5a46;
  }
  
  &::placeholder {
    color: #888;
  }
`

const TextArea = styled.textarea`
  border: none;
  border-bottom: 1px solid #ccc;
  padding: 0.5rem 0;
  font-size: 0.9rem;
  outline: none;
  resize: vertical;
  min-height: 100px;
  transition: border-color 0.3s ease;
  
  &:focus {
    border-color: #5a5a46;
  }
  
  &::placeholder {
    color: #888;
  }
`

const SubmitButton = styled.button`
  background-color: #5a5a46;
  color: white;
  border: none;
  padding: 0.6rem 1.5rem;
  font-size: 0.9rem;
  cursor: pointer;
  align-self: flex-start;
  margin-top: 1rem;
  transition: background-color 0.3s ease;
  
  &:hover {
    background-color: #4a4a36;
  }
`

const SocialIcons = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;
`

const SocialIcon = styled.a`
  color: #5a5a46;
  transition: color 0.3s ease;
  
  &:hover {
    color: #4a4a36;
  }
`

// Main Component
export default function ContactForm() {
  return (
    <ContactContainer>
      <LogoContainer>
        <Logo>
          <LogoImage src="/imgs/home/images.png" alt="Elisha Logo" />
        </Logo>
      </LogoContainer>

      <FormContainer>
        <FormTitle>Contact us</FormTitle>
        <Form onSubmit={(e) => e.preventDefault()}>
          <InputGroup>
            <Input type="text" placeholder="Full Name" />
          </InputGroup>
          <InputGroup>
            <Input type="email" placeholder="E-mail" />
          </InputGroup>
          <InputGroup>
            <TextArea placeholder="Message" />
          </InputGroup>
          <SubmitButton type="submit">Contact us</SubmitButton>
        </Form>

        <SocialIcons>
          <SocialIcon href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <Facebook size={20} />
          </SocialIcon>
          <SocialIcon href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
            <Twitter size={20} />
          </SocialIcon>
          <SocialIcon href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <Instagram size={20} />
          </SocialIcon>
        </SocialIcons>
      </FormContainer>
    </ContactContainer>
  )
}
