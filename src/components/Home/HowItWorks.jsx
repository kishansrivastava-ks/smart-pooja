import React from 'react'
import styled from 'styled-components'
import { motion } from 'framer-motion'
import { Search, UserCheck, Calendar, Sparkles } from 'lucide-react'

const Section = styled.section`
  padding: 4rem 1rem 5rem 1rem;
  background: linear-gradient(135deg, #fef3c7 0%, #fff8e1 100%);
  margin: 0 auto;
`

const Container = styled.div`
  max-width: 1100px;
  margin: 0 auto;
`

const Title = styled.h2`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 3.5rem;
  color: ${({ theme }) => theme.colors.primary};
`

const StepsContainer = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  margin-bottom: 4rem;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 3rem;
  }
`

const ProgressLine = styled.div`
  position: absolute;
  top: 50px;
  left: 12.5%;
  right: 12.5%;
  height: 4px;
  background: ${({ theme }) => theme.colors.border};
  border-radius: 2px;
  z-index: 1;

  @media (max-width: 768px) {
    display: none;
  }
`

const ProgressFill = styled(motion.div)`
  height: 100%;
  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.colors.primary},
    ${({ theme }) => theme.colors.accent}
  );
  border-radius: 2px;
  width: 100%;
`

const StepCard = styled(motion.div)`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  z-index: 2;
  max-width: 220px;

  @media (max-width: 768px) {
    max-width: 100%;
  }
`

const StepCircle = styled(motion.div)`
  width: 100px;
  height: 100px;
  background: ${({ theme }) => theme.colors.cardBg};
  border: 4px solid ${({ theme }) => theme.colors.primary};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  box-shadow: 0 8px 24px rgba(217, 119, 6, 0.2);
`

const StepNumber = styled.span`
  position: absolute;
  top: -8px;
  right: -8px;
  width: 28px;
  height: 28px;
  background: ${({ theme }) => theme.colors.accent};
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 0.9rem;
  box-shadow: 0 2px 8px rgba(185, 28, 28, 0.3);
`

const StepTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.4rem;
  margin: 0 0 0.8rem 0;
  color: ${({ theme }) => theme.colors.accent};
`

const StepDescription = styled.p`
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.6;
  margin: 0;
`

const CTASection = styled.div`
  text-align: center;
  margin-top: 2.5rem;
`

const CTAButton = styled.button`
  background: ${({ theme }) => theme.colors.primary};
  color: white;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.3rem;
  font-weight: 600;
  padding: 0.9rem 2.5rem;
  border-radius: 30px;
  border: none;
  cursor: pointer;
  box-shadow: 0 6px 18px rgba(217, 119, 6, 0.3);
  transition: all 0.3s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.accent};
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(185, 28, 28, 0.4);
  }
`

const HowItWorks = () => {
  const steps = [
    {
      icon: <Search size={40} />,
      title: 'Choose Your Pooja',
      description:
        'Browse our curated selection of authentic poojas and select the ritual that resonates with your spiritual needs.',
    },
    {
      icon: <UserCheck size={40} />,
      title: 'Select Pandit',
      description:
        'Choose from our verified Pandits based on language, tradition, and location preferences.',
    },
    {
      icon: <Calendar size={40} />,
      title: 'Book & Schedule',
      description:
        'Pick your preferred date and time, add any special requirements, and secure your booking with advance payment.',
    },
    {
      icon: <Sparkles size={40} />,
      title: 'Experience Divinity',
      description:
        'Our Pandit arrives with all materials, performs the sacred ritual, and guides you through the divine experience.',
    },
  ]

  return (
    <Section>
      <Container>
        <Title>How It Works</Title>

        <StepsContainer>
          <ProgressLine>
            <ProgressFill
              initial={{ width: '0%' }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 2, ease: 'easeInOut', delay: 0.5 }}
            />
          </ProgressLine>

          {steps.map((step, index) => (
            <StepCard
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <StepCircle
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                {step.icon}
                <StepNumber>{index + 1}</StepNumber>
              </StepCircle>
              <StepTitle>{step.title}</StepTitle>
              <StepDescription>{step.description}</StepDescription>
            </StepCard>
          ))}
        </StepsContainer>

        <CTASection>
          <CTAButton
            onClick={() => alert('Navigate to booking page')}
            aria-label="Start booking a pooja"
          >
            Start Your Spiritual Journey
          </CTAButton>
        </CTASection>
      </Container>
    </Section>
  )
}

export default HowItWorks
