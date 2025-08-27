import React from 'react'
import styled from 'styled-components'
import { motion } from 'framer-motion'
import { Search } from 'lucide-react'

// Hero section wrapper with background and overlay
const HeroSection = styled.section`
  position: relative;
  min-height: 90vh;
  /* width: 100vw; */
  background:
    linear-gradient(to bottom, rgba(217, 119, 6, 0.65), rgba(185, 28, 28, 0.52)),
    url('/hero.jpg') center/cover no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2.5rem 1rem 2rem 1rem;
`

// Centered hero content
const Content = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 96vw;
  max-width: 600px;
  text-align: center;
  color: #fff;
`

// Main intro
const Title = styled(motion.h1)`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(2.15rem, 8vw, 2.8rem);
  margin: 0 0 0.6rem 0;
  color: #fffbea;
  text-shadow: 0 4px 18px rgba(49, 24, 1, 0.19);
`

// Subheading
const Tagline = styled(motion.p)`
  margin-bottom: 1.4rem;
  font-size: clamp(1.15rem, 3vw, 1.32rem);
  font-weight: 400;
  line-height: 1.5;
  color: #fff;
`

// Search Bar
const SearchBar = styled(motion.form)`
  background: rgba(255, 255, 254, 0.93);
  border-radius: 2rem;
  padding: 0.35rem 0.65rem 0.35rem 1rem;
  box-shadow: 0 2px 16px rgba(49, 24, 1, 0.08);
  width: 100%;
  max-width: 420px;
  display: flex;
  align-items: center;
  gap: 0.7rem;
  margin-bottom: 2rem;
`

const Input = styled.input`
  flex: 1 1 0;
  border: none;
  outline: none;
  font-size: 1.11rem;
  background: transparent;
  color: ${({ theme }) => theme.colors.text};
  font-family: ${({ theme }) => theme.fonts.body};
`

const SearchButton = styled.button`
  border: none;
  background: ${({ theme }) => theme.colors.accent};
  color: #fff;
  border-radius: 1.2rem;
  font-size: 1rem;
  padding: 0.46rem 0.94rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.3rem;
  cursor: pointer;
  transition: background 0.23s;
  &:hover {
    background: ${({ theme }) => theme.colors.primary};
  }
`

// Stats Row (optional, adapt content/stats as needed)
const StatsRow = styled(motion.div)`
  display: flex;
  gap: 1.4rem;
  justify-content: center;
  margin-top: 0.7rem;
  flex-wrap: wrap;
`

const Stat = styled.div`
  background: rgba(254, 243, 199, 0.22);
  border-radius: 10px;
  padding: 0.65rem 1.2rem;
  color: #fffbea;
  font-size: 1rem;
  font-weight: 500;
  min-width: 130px;
  box-shadow: 0 1px 10px rgba(49, 24, 1, 0.04);
`

// Main component
const HomePageHero = () => {
  return (
    <HeroSection>
      <Content
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <Title
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.78, delay: 0.2 }}
        >
          Experience Divine Rituals, Effortlessly
        </Title>
        <Tagline
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.38 }}
        >
          Book authentic poojas & trusted Pandits across India. Transparent, simple & spiritual —{' '}
          <b>with DivyaSeva.</b>
        </Tagline>
        <SearchBar
          as={motion.form}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.93, delay: 0.5 }}
          onSubmit={(e) => e.preventDefault()}
        >
          <Input
            type="text"
            placeholder="Search for a pooja, festival, or Pandit..."
            aria-label="Search"
          />
          <SearchButton type="submit">
            <Search size={19} /> Search
          </SearchButton>
        </SearchBar>
        <StatsRow
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.99 }}
          transition={{ duration: 1.02, delay: 0.8 }}
        >
          <Stat>5000+ Poojas conducted</Stat>
          <Stat>300+ Verified Pandits</Stat>
          <Stat>100+ Cities Served</Stat>
        </StatsRow>
      </Content>
    </HeroSection>
  )
}

export default HomePageHero
