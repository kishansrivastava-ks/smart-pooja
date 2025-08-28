import React from 'react'
import styled from 'styled-components'
import { motion } from 'framer-motion'
import { Star, Quote, ArrowRight } from 'lucide-react'

const Section = styled.section`
  padding: 2rem 1rem;
  background: linear-gradient(135deg, #fff8e1 0%, #fef3c7 50%, #fff8e1 100%);
  position: relative;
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
  font-size: 1.1rem;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 3.5rem;
  opacity: 0.8;
`

const TestimonialsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2.5rem;
  margin-bottom: 3rem;
`

const TestimonialCard = styled(motion.div)`
  background: ${({ theme }) => theme.colors.cardBg};
  border-radius: 16px;
  padding: 2rem 2rem;
  box-shadow:
    0 2px 10px rgba(217, 119, 6, 0.1),
    0 4px 15px rgba(185, 28, 28, 0.08);
  position: relative;
  /* border: 2px solid transparent; */
  border: 1px solid white;
  transition: all 0.4s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    transform: translateY(-5px);
    box-shadow:
      0 8px 25px rgba(217, 119, 6, 0.15),
      0 15px 35px rgba(185, 28, 28, 0.12);
  }
`

const QuoteIcon = styled.div`
  position: absolute;
  top: -10px;
  left: 2rem;
  width: 40px;
  height: 40px;
  background: ${({ theme }) => theme.colors.primary};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  box-shadow: 0 4px 12px rgba(217, 119, 6, 0.3);
`

const TestimonialText = styled.p`
  font-size: 1.1rem;
  line-height: 1.7;
  color: ${({ theme }) => theme.colors.text};
  margin: 1.5rem 0 1.8rem 0;
  font-style: italic;
`

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`

const Avatar = styled.div`
  width: 55px;
  height: 55px;
  background: ${({ theme }) => theme.colors.border};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  color: ${({ theme }) => theme.colors.primary};
  font-size: 1.2rem;
  border: 3px solid ${({ theme }) => theme.colors.primary};
`

const UserDetails = styled.div`
  flex: 1;
`

const UserName = styled.h4`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.2rem;
  margin: 0 0 0.3rem 0;
  color: ${({ theme }) => theme.colors.accent};
`

const UserLocation = styled.p`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.text};
  margin: 0 0 0.5rem 0;
  opacity: 0.8;
`

const Rating = styled.div`
  display: flex;
  gap: 0.2rem;
  align-items: center;
`

const ViewAllSection = styled.div`
  text-align: center;
  margin-top: 3rem;
`

const ViewAllButton = styled.button`
  background: transparent;
  color: ${({ theme }) => theme.colors.primary};
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.2rem;
  font-weight: 700;
  padding: 0.8rem 2.5rem;
  border-radius: 30px;
  border: 3px solid ${({ theme }) => theme.colors.primary};
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.8rem;
  transition: all 0.35s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.primary};
    color: white;
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(217, 119, 6, 0.3);
  }
`

const Testimonials = () => {
  const testimonials = [
    {
      text: 'DivyaSeva made our Ganesh Chaturthi celebration truly divine. The Pandit arrived punctually with all materials and performed the ritual with such devotion. Our family felt blessed throughout the entire ceremony.',
      name: 'Priya Sharma',
      location: 'Mumbai, Maharashtra',
      rating: 5,
      initial: 'P',
    },
    {
      text: 'Booking our wedding ceremonies through DivyaSeva was the best decision. The Pandit explained every ritual beautifully and made our special day even more meaningful. Highly recommended for authentic ceremonies.',
      name: 'Rajesh & Kavitha',
      location: 'Bangalore, Karnataka',
      rating: 5,
      initial: 'R',
    },
    {
      text: 'The Navagraha Shanti pooja conducted by DivyaSeva brought peace to our home. The Pandit was knowledgeable, respectful, and performed the ritual with complete dedication. We felt positive energy immediately.',
      name: 'Suresh Gupta',
      location: 'Delhi, NCR',
      rating: 5,
      initial: 'S',
    },
    {
      text: "As NRIs, we were worried about finding authentic poojas for our new home. DivyaSeva's Vastu Puja service was perfect - traditional, genuine, and conducted with proper Sanskrit mantras. Thank you!",
      name: 'Meera Patel',
      location: 'Ahmedabad, Gujarat',
      rating: 5,
      initial: 'M',
    },
    {
      text: 'The Lakshmi Puja for Diwali was beautifully organized. The Pandit was punctual, brought quality materials, and guided us through each step. Our celebration was truly blessed and memorable.',
      name: 'Anand Krishnan',
      location: 'Chennai, Tamil Nadu',
      rating: 5,
      initial: 'A',
    },
    {
      text: "DivyaSeva helped us perform our father's annual ceremony with complete authenticity. The Pandit was compassionate, knowledgeable, and ensured all rituals were performed according to our family traditions.",
      name: 'Vikram Singh',
      location: 'Jaipur, Rajasthan',
      rating: 5,
      initial: 'V',
    },
  ]

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <Star key={index} size={16} fill={index < rating ? '#D97706' : 'none'} color="#D97706" />
    ))
  }

  return (
    <Section>
      <Container>
        <Title>What Our Devotees Say</Title>
        <Subtitle>
          Read authentic experiences from families who trusted DivyaSeva for their sacred ceremonies
        </Subtitle>

        <TestimonialsGrid>
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <QuoteIcon>
                <Quote size={20} />
              </QuoteIcon>

              <TestimonialText>{testimonial.text}</TestimonialText>

              <UserInfo>
                <Avatar>{testimonial.initial}</Avatar>
                <UserDetails>
                  <UserName>{testimonial.name}</UserName>
                  <UserLocation>{testimonial.location}</UserLocation>
                  <Rating>{renderStars(testimonial.rating)}</Rating>
                </UserDetails>
              </UserInfo>
            </TestimonialCard>
          ))}
        </TestimonialsGrid>

        <ViewAllSection>
          <ViewAllButton
            onClick={() => alert('Navigate to all reviews page')}
            aria-label="View all customer reviews"
          >
            View All Reviews <ArrowRight size={18} />
          </ViewAllButton>
        </ViewAllSection>
      </Container>
    </Section>
  )
}

export default Testimonials
