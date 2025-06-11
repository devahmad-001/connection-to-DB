"use client"

import styled from "styled-components"

// Styled Components
const SectionContainer = styled.section`
  max-width: 1000px;
  margin: 0 auto;
  padding: 2rem 1rem;
  font-family: sans-serif;
`

const TeamGrid = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 1.5rem;
  margin-bottom: 2rem;
`

const TeamMember = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 120px;
`

const MemberImageContainer = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  border: 3px solid #777;
  overflow: hidden;
  margin-bottom: 0.5rem;
`

const MemberImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`

const MemberRole = styled.p`
  font-size: 0.8rem;
  color: #555;
  margin: 0 0 0.5rem;
  text-align: center;
`

const MemberName = styled.div`
  background-color: #e8d7cf;
  padding: 0.25rem 0.75rem;
  border-radius: 15px;
  font-size: 0.7rem;
  color: #555;
`

const MessageSection = styled.div`
  border-top: 1px solid #eee;
  padding-top: 1.5rem;
`

const MessageHeader = styled.h3`
  font-size: 0.9rem;
  font-weight: 600;
  color: #555;
  margin: 0 0 0.5rem;
`

const MessageText = styled.div`
  font-size: 0.9rem;
  line-height: 1.6;
  color: #555;
  
  p {
    margin-bottom: 1rem;
  }
  
  strong {
    font-weight: 600;
  }
`

const SignatureSection = styled.div`
  margin-top: 1.5rem;
`

const SignatureName = styled.p`
  font-weight: 600;
  margin: 0 0 0.25rem;
  font-size: 0.9rem;
`

const SignatureDetails = styled.p`
  margin: 0 0 0.25rem;
  font-size: 0.85rem;
`

// Main Component
export default function TeamSection() {
  const teamMembers = [
    {
      id: 1,
      name: "Abdul Tariq",
      role: "Managing Director",
      image: "/images/about-us-imgs/men1.jpeg",
    },
    {
      id: 2,
      name: "Emad Masood",
      role: "Business partner",
      image: "/images/about-us-imgs/men2.jpeg",
    },
    {
      id: 3,
      name: "M. Waleed",
      role: "Web Developer",
      image: "/images/about-us-imgs/men3.jpeg",
    },
    {
      id: 4,
      name: "M. Maaz",
      role: "Backend Developer",
      image: "/images/about-us-imgs/men4.jpeg",
    },
    {
      id: 5,
      name: "M. Jamal",
      role: "Logo & UI Design",
      image: "/images/about-us-imgs/men1.jpeg",
    },
  ]

  return (
    <SectionContainer>
      <TeamGrid>
        {teamMembers.map((member) => (
          <TeamMember key={member.id}>
            <MemberImageContainer>
              <MemberImage src={member.image} alt={member.name} />
            </MemberImageContainer>
            <MemberRole>{member.role}</MemberRole>
            <MemberName>{member.name}</MemberName>
          </TeamMember>
        ))}
      </TeamGrid>

      <MessageSection>
        <MessageHeader>Message From Managing Director:</MessageHeader>
        <MessageText>
          <p>Dear valued fashion enthusiasts,</p>

          <p>
            Exciting news awaits you as we are thrilled to introduce our brand-new clothing venture,{" "}
            <strong>Elisha!</strong> We are on the verge of launching an online fashion emporium that will redefine
            style and individuality.
          </p>

          <p>
            At Elisha, we believe in the power of self-expression through fashion and an art of embracing one's
            uniqueness. Our carefully curated collection will cater to all your fashion desires, ensuring you step into
            the spotlight wherever you go.
          </p>

          <p>
            Our team has worked tirelessly to bring you a diverse range of high-quality pieces that embody the latest
            trends and timeless classics. From chic casual wear to sophisticated formal ensembles, we have something
            special in store for every occasion and every taste.
          </p>

          <p>
            <strong>Join Us for Masterminds!</strong>
          </p>

          <p>
            Allow me to introduce myself, Mehak Tariq, the Managing Director of Elisha. With an unwavering passion for
            fashion and a vision to bring forth a brand that resonates with the modern generation, I am delighted to
            embark on this sartorial journey with you.
          </p>

          <p>
            <strong>Stay Connected:</strong>
          </p>

          <p>
            As the launch of our online store approaches rapidly, we encourage you to stay connected with us. Bookmark
            our website <strong>theelisha.com</strong> to be the first to experience our exclusive collection.
            Additionally, you can reach out to us through the provided contact details for any inquiries or to join our
            mailing list.
          </p>

          <p>
            <strong>Visit Our Office:</strong>
          </p>

          <p>
            For our patrons in Lahore, Pakistan, we invite you to our office located at Landmark Plaza, Jail road. Come
            and get a sneak peek into the world of Elisha while we prepare for our grand launch. Your excitement
            matters!
          </p>

          <p>
            <strong>Get Ready for Elisha:</strong>
          </p>

          <p>
            We're counting down the days until our grand opening, and we cannot wait to share the Elisha experience with
            all of you. Your unwavering support will be our guiding light as we embark on this exciting journey
            together.
          </p>

          <p>
            Fashion forward, trendsetters - the future belongs to Elisha! Be a part of this captivating venture, and
            let's redefine fashion in Pakistan and beyond.
          </p>

          <p>With fashionable regards,</p>
        </MessageText>

        <SignatureSection>
          <SignatureName>Mehak Tariq</SignatureName>
          <SignatureDetails>Managing Director, Elisha</SignatureDetails>
          <SignatureDetails>Contact: +92 305 4113858</SignatureDetails>
          <SignatureDetails>Email: info@theelisha.com</SignatureDetails>
        </SignatureSection>
      </MessageSection>
    </SectionContainer>
  )
}
