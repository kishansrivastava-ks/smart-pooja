import React, { useEffect, useRef } from 'react'
import styled, { keyframes } from 'styled-components'
import { motion } from 'framer-motion'
import { Calendar, ArrowRight } from 'lucide-react'

const scroll = keyframes`
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-100%);
  }
`

const Section = styled.section`
  padding: 2rem 0;
  background: ${({ theme }) => theme.colors.background};
  overflow: hidden;
`

const Container = styled.div`
  max-width: 1300px;
  margin: 0 auto;
  padding: 0 1rem;
`

const Title = styled.h2`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 2.3rem;
  text-align: center;
  margin-bottom: 0.8rem;
  color: ${({ theme }) => theme.colors.primary};
`

const Subtitle = styled.p`
  text-align: center;
  font-size: 1.1rem;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 3rem;
  opacity: 0.8;
`

const CarouselContainer = styled.div`
  position: relative;
  width: 100%;
  overflow: hidden;
  /* background: linear-gradient(135deg, #fef3c7 0%, #fff8e1 100%); */
  border-radius: 8px;
  padding: 1rem 0;
  /* box-shadow: inset 0 2px 8px rgba(217, 119, 6, 0.1); */
`

const CarouselTrack = styled.div`
  display: flex;
  gap: 3rem;
  animation: ${scroll} 35s linear infinite;
  width: fit-content;

  &:hover {
    animation-play-state: paused;
  }
`

const Card = styled(motion.div)`
  min-width: 280px;
  /* background: ${({ theme }) => theme.colors.cardBg}; */
  border-radius: 8px;
  /* padding: 1.8rem 1.5rem; */
  padding-bottom: 1.5rem;
  box-shadow: 0 4px 12px rgba(49, 24, 1, 0.08);
  /* border: 2px solid transparent; */
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    transform: translateY(-3px);
    box-shadow: 0 8px 20px rgba(217, 119, 6, 0.15);
  }
`

const ImagePlaceholder = styled.img`
  width: 100%;
  height: 160px;
  background: ${({ theme }) => theme.colors.border};
  /* border-radius: 12px; */
  margin-bottom: 1.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.text};
  /* opacity: 0.7; */
`

const CardTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.3rem;
  margin: 0 0 0.8rem 0;
  color: ${({ theme }) => theme.colors.accent};
  line-height: 1.3;
  padding: 0 1rem;
`

const CardDescription = styled.p`
  font-size: 0.95rem;
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.5;
  margin: 0 0 1.2rem 0;
  padding: 0 1rem;
`

const DateSection = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
  padding: 0 1rem;
`

const DateInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: ${({ theme }) => theme.colors.primary};
  font-weight: 600;
  font-size: 0.95rem;
`

const BookButton = styled.button`
  background: ${({ theme }) => theme.colors.primary};
  color: white;
  border: none;
  border-radius: 20px;
  padding: 0.4rem 0.9rem;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.3rem;
  transition: background 0.3s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.accent};
  }
`

const UpcomingPoojas = () => {
  const upcomingPoojas = [
    {
      pooja: 'Ganesh Chaturthi Puja',
      desc: 'Celebrate the birth of Lord Ganesha with this special pooja.',
      date: '2025-09-10',
      image: '/poojas/ganesh-pooja.webp',
    },
    {
      pooja: 'Navaratri Festival Puja',
      desc: 'Nine nights of worship to Goddess Durga for protection and strength.',
      date: '2025-10-01',
      image: '/poojas/navratri.jpg',
    },
    {
      pooja: 'Diwali Lakshmi Puja',
      desc: 'Prayers for wealth and prosperity during the festival of lights.',
      date: '2025-11-02',
      image: '/poojas/diwali.jpg',
    },
    {
      pooja: 'Karthika Deepam Puja',
      desc: 'Lighting lamps for enlightenment and purification.',
      date: '2025-11-15',
      image: '/poojas/karthika.jpg',
    },
    {
      pooja: 'Makar Sankranti Puja',
      desc: 'Harvest festival prayers for abundance and joy.',
      date: '2026-01-14',
      image: '/poojas/sankranti.jpg',
    },
  ]

  // Duplicate the array to create seamless infinite scroll
  const duplicatedPoojas = [...upcomingPoojas, ...upcomingPoojas]

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  }

  return (
    <Section>
      <Container>
        <Title>Upcoming Sacred Events</Title>
        <Subtitle>Join us in celebrating these divine occasions with authentic rituals</Subtitle>

        <CarouselContainer>
          <CarouselTrack>
            {duplicatedPoojas.map((pooja, index) => (
              <Card
                key={`${pooja.pooja}-${index}`}
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <ImagePlaceholder src={pooja.image} alt={pooja.pooja} />
                <CardTitle>{pooja.pooja}</CardTitle>
                <CardDescription>{pooja.desc}</CardDescription>
                <DateSection>
                  <DateInfo>
                    <Calendar size={16} />
                    {formatDate(pooja.date)}
                  </DateInfo>
                  <BookButton
                    onClick={() => alert(`Book ${pooja.pooja}`)}
                    aria-label={`Book ${pooja.pooja}`}
                  >
                    Book <ArrowRight size={14} />
                  </BookButton>
                </DateSection>
              </Card>
            ))}
          </CarouselTrack>
        </CarouselContainer>
      </Container>
    </Section>
  )
}

export default UpcomingPoojas
