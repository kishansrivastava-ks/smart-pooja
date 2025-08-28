import React from 'react'
import styled from 'styled-components'
import { motion } from 'framer-motion'
import { Shield, Star, Clock, Heart, Users, Award, MapPin, Phone } from 'lucide-react'

const Section = styled.section`
  padding: 5rem 1rem;
  background: ${({ theme }) => theme.colors.background};
  position: relative;
  overflow: hidden;
`

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`

const Title = styled.h2`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 1rem;
  color: ${({ theme }) => theme.colors.primary};
`

const Subtitle = styled.p`
  text-align: center;
  font-size: 1.2rem;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 4rem;
  opacity: 0.8;
`

const MainGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  margin-bottom: 4rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`

const LeftContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`

const FeatureItem = styled(motion.div)`
  display: flex;
  align-items: flex-start;
  gap: 1.2rem;
  padding: 1.5rem;
  background: ${({ theme }) => theme.colors.cardBg};
  border-radius: 16px;
  border-left: 4px solid ${({ theme }) => theme.colors.primary};
  box-shadow: 0 4px 15px rgba(217, 119, 6, 0.1);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;

  &:hover {
    transform: translateX(8px);
    box-shadow: 0 8px 25px rgba(217, 119, 6, 0.2);
  }
`

const IconWrapper = styled.div`
  width: 50px;
  height: 50px;
  background: ${({ theme }) => theme.colors.primary};
  color: white;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`

const FeatureContent = styled.div`
  flex: 1;
`

const FeatureTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.3rem;
  margin: 0 0 0.5rem 0;
  color: ${({ theme }) => theme.colors.accent};
`

const FeatureDesc = styled.p`
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.6;
  margin: 0;
`

const RightContent = styled(motion.div)`
  position: relative;
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.primary},
    ${({ theme }) => theme.colors.accent}
  );
  border-radius: 20px;
  padding: 1rem;
  color: white;
  text-align: center;
  box-shadow: 0 20px 40px rgba(217, 119, 6, 0.3);
`

const TrustBadge = styled.div`
  background: rgba(255, 255, 255, 0.15);
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  backdrop-filter: blur(10px);
`

const TrustTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: #ffffff;
`

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-bottom: 2rem;
`

const StatItem = styled.div`
  text-align: center;
`

const StatNumber = styled.div`
  font-size: 2.5rem;
  font-weight: bold;
  font-family: ${({ theme }) => theme.fonts.heading};
  margin-bottom: 0.5rem;
`

const StatLabel = styled.div`
  font-size: 0.95rem;
  opacity: 0.9;
`

const CTAButton = styled.button`
  background: white;
  color: ${({ theme }) => theme.colors.primary};
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.2rem;
  font-weight: 600;
  padding: 1rem 2rem;
  border-radius: 30px;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 1rem;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
  }
`

const BottomFeatures = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
`

const MiniFeature = styled(motion.div)`
  text-align: center;
  padding: 2rem 1rem;
  background: ${({ theme }) => theme.colors.cardBg};
  border-radius: 16px;
  border: 2px solid transparent;
  transition: all 0.3s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    transform: translateY(-5px);
  }
`

const MiniIconWrapper = styled.div`
  width: 70px;
  height: 70px;
  background: ${({ theme }) => theme.colors.primary};
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem auto;
`

const WhyChooseUs = () => {
  const mainFeatures = [
    {
      icon: <Shield size={24} />,
      title: 'Verified Sacred Practitioners',
      description:
        'Every Pandit is thoroughly vetted for authenticity, knowledge, and spiritual integrity.',
    },
    {
      icon: <Star size={24} />,
      title: 'Authentic Rituals & Traditions',
      description:
        'Experience genuine ceremonies following ancient Vedic scriptures and regional customs.',
    },
    {
      icon: <Clock size={24} />,
      title: 'Flexible Scheduling',
      description: 'Book poojas at your convenience with same-day and advance booking options.',
    },
    {
      icon: <Heart size={24} />,
      title: 'Complete Peace of Mind',
      description:
        'From materials to mantras, we handle everything so you can focus on your spiritual experience.',
    },
  ]

  const bottomFeatures = [
    { icon: <MapPin size={32} />, title: '100+ Cities', desc: 'Pan-India Service' },
    { icon: <Phone size={32} />, title: '24/7 Support', desc: 'Always Here for You' },
    { icon: <Users size={32} />, title: '50,000+ Families', desc: 'Trust DivyaSeva' },
    { icon: <Award size={32} />, title: 'Premium Quality', desc: 'Sacred Materials' },
  ]

  return (
    <Section>
      <Container>
        <Title>Why Choose DivyaSeva</Title>
        <Subtitle>Your trusted partner in sacred ceremonies and spiritual celebrations</Subtitle>

        <MainGrid>
          <LeftContent>
            {mainFeatures.map((feature, index) => (
              <FeatureItem
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <IconWrapper>{feature.icon}</IconWrapper>
                <FeatureContent>
                  <FeatureTitle>{feature.title}</FeatureTitle>
                  <FeatureDesc>{feature.description}</FeatureDesc>
                </FeatureContent>
              </FeatureItem>
            ))}
          </LeftContent>

          <RightContent
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <TrustBadge>
              <TrustTitle>Trusted by Thousands</TrustTitle>
              <StatsGrid>
                <StatItem>
                  <StatNumber>15K+</StatNumber>
                  <StatLabel>Poojas Completed</StatLabel>
                </StatItem>
                <StatItem>
                  <StatNumber>500+</StatNumber>
                  <StatLabel>Expert Pandits</StatLabel>
                </StatItem>
                <StatItem>
                  <StatNumber>4.8★</StatNumber>
                  <StatLabel>Average Rating</StatLabel>
                </StatItem>
                <StatItem>
                  <StatNumber>99%</StatNumber>
                  <StatLabel>Satisfaction Rate</StatLabel>
                </StatItem>
              </StatsGrid>
              <CTAButton onClick={() => alert('Navigate to booking')}>
                Book Your Pooja Today
              </CTAButton>
            </TrustBadge>
          </RightContent>
        </MainGrid>

        <BottomFeatures>
          {bottomFeatures.map((feature, index) => (
            <MiniFeature
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <MiniIconWrapper>{feature.icon}</MiniIconWrapper>
              <h4
                style={{
                  margin: '0 0 0.5rem 0',
                  color: '#B91C1C',
                  fontFamily: 'Merriweather, serif',
                }}
              >
                {feature.title}
              </h4>
              <p style={{ margin: 0, fontSize: '0.95rem', opacity: 0.8 }}>{feature.desc}</p>
            </MiniFeature>
          ))}
        </BottomFeatures>
      </Container>
    </Section>
  )
}

export default WhyChooseUs
