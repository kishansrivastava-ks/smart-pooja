import React from 'react'
import styled from 'styled-components'
import { motion } from 'framer-motion'

const Section = styled.section`
  padding: 3rem 1rem 4.7rem 1rem;
  max-width: 1200px;
  margin: 0 auto;
  color: ${({ theme }) => theme.colors.text};
`

const Title = styled.h2`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 2.4rem;
  color: ${({ theme }) => theme.colors.primary};
`

const CardsGrid = styled.div`
  display: grid;
  gap: 3rem;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
`

const Card = styled(motion.div)`
  background: linear-gradient(135deg, #fff8e1, #feedd7);
  border-radius: 8px;
  /* padding: 1.9rem 1.8rem 2.3rem 1.8rem; */
  /* padding: 1.5rem; */
  box-shadow:
    0 6px 12px rgba(185, 28, 28, 0.1),
    0 12px 28px rgba(217, 119, 6, 0.16);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  height: 100%;
  transition:
    transform 0.1s ease,
    box-shadow 0.1s ease;
  &:hover {
    box-shadow:
      0 10px 18px rgba(185, 28, 28, 0.14),
      0 18px 38px rgba(217, 119, 6, 0.26);
    transform: translateY(-9px);
  }
  overflow: hidden;
`

const ImagePlaceholder = styled.img`
  background: #e2c293;
  /* border-radius: 8px; */
  height: 160px;
  margin-bottom: 1.5rem;
  filter: brightness(0.9);
  box-shadow: inset 0 0 8px rgba(255, 255, 255, 0.35);
`

const CardTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.48rem;
  margin: 0 0 0.9rem 0;
  color: ${({ theme }) => theme.colors.accent};
  letter-spacing: 0.025em;
  padding: 0 1rem;
`

const CardDesc = styled.p`
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.text};
  flex-grow: 1;
  line-height: 1.6;
  margin-bottom: 1.4rem;
  padding: 0 1rem;
`

const ViewMoreLink = styled.button`
  align-self: flex-start;
  background: ${({ theme }) => theme.colors.primary};
  color: #fff;
  font-size: 0.95rem;
  font-weight: 600;
  padding: 0.48rem 1.15rem;
  border-radius: 20px;
  border: none;
  cursor: pointer;
  transition: background 0.27s ease;
  &:hover {
    background: ${({ theme }) => theme.colors.accent};
  }
  margin: 0 1rem 1.5rem;
`

const ViewAllButtonWrapper = styled.div`
  margin-top: 3rem;
  text-align: center;
`

const ViewAllButton = styled.button`
  background: transparent;
  color: ${({ theme }) => theme.colors.primary};
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.22rem;
  font-weight: 700;
  padding: 0.6rem 2rem;
  border-radius: 30px;
  border: 2.7px solid ${({ theme }) => theme.colors.primary};
  cursor: pointer;
  transition: all 0.35s ease;
  &:hover {
    background: ${({ theme }) => theme.colors.primary};
    color: #fff;
    border-color: ${({ theme }) => theme.colors.accent};
  }
`

const FeaturedPoojas = () => {
  const poojas = [
    {
      name: 'Ganesh Puja',
      desc: 'Invoke Lord Ganesha&apos;s blessings for new beginnings and success.',
      image_url: '/poojas/ganesh-pooja.webp',
    },
    {
      name: 'Satyanarayan Puja',
      desc: 'A popular puja to express gratitude and seek prosperity.',
      image_url: '/poojas/satyanarayan.jpg',
    },
    {
      name: 'Navagraha Shanti',
      desc: 'Ritual to pacify the nine planets and reduce astrological doshas.',
      image_url: '/poojas/navagraha.webp',
    },
    {
      name: 'Lakshmi Puja',
      desc: 'Worship Goddess Lakshmi for wealth, fortune, and wellbeing.',
      image_url: '/poojas/laxmi.jpg',
    },
    {
      name: 'Havan & Yajna',
      desc: 'Fire rituals performed for purification and divine grace.',
      image_url: '/poojas/havan.jpeg',
    },
    {
      name: 'Rudrabhishek',
      desc: 'Abhishek (holy bath) of Lord Shiva to remove negative energies.',
      image_url: '/poojas/rudra-abhishek.jpg',
    },
  ]

  return (
    <Section>
      <Title>Featured Poojas & Services</Title>
      <CardsGrid>
        {poojas.map(({ name, desc, image_url }) => (
          <Card
            key={name}
            whileHover={{ scale: 1.06 }}
            transition={{ type: 'spring', stiffness: 150 }}
            tabIndex={0}
            aria-label={`Pooja service: ${name}`}
          >
            <ImagePlaceholder src={image_url} aria-hidden="true" />
            <CardTitle>{name}</CardTitle>
            <CardDesc>{desc}</CardDesc>
            <ViewMoreLink
              type="button"
              onClick={() => alert(`View more clicked for ${name}. Implement detailed navigation.`)}
              aria-label={`View more about ${name}`}
            >
              View More
            </ViewMoreLink>
          </Card>
        ))}
      </CardsGrid>
      <ViewAllButtonWrapper>
        <ViewAllButton
          type="button"
          onClick={() => alert('Navigate to full pooja catalog page.')}
          aria-label="View all poojas and services"
        >
          View All Poojas
        </ViewAllButton>
      </ViewAllButtonWrapper>
    </Section>
  )
}

export default FeaturedPoojas
