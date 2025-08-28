import React, { useState } from 'react'
import styled from 'styled-components'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Phone, Mail, MessageCircle, Clock, HelpCircle } from 'lucide-react'

const Section = styled.section`
  padding: 3rem 1rem;
  background: ${({ theme }) => theme.colors.background};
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
  margin-bottom: 4rem;
  opacity: 0.8;
`

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
`

// FAQ Section
const FAQContainer = styled.div``

const FAQTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.8rem;
  margin-bottom: 2rem;
  color: ${({ theme }) => theme.colors.accent};
  display: flex;
  align-items: center;
  gap: 0.8rem;
`

const FAQList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`

const FAQItem = styled.div`
  background: ${({ theme }) => theme.colors.cardBg};
  border-radius: 12px;
  border: 2px solid transparent;
  overflow: hidden;
  transition: border-color 0.3s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
  }
`

const FAQQuestion = styled.button`
  width: 100%;
  padding: 1.3rem 1.5rem;
  background: none;
  border: none;
  text-align: left;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 1.1rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
  transition: background 0.3s ease;

  &:hover {
    background: rgba(217, 119, 6, 0.05);
  }
`

const ChevronIcon = styled(motion.div)`
  color: ${({ theme }) => theme.colors.primary};
  display: flex;
  align-items: center;
`

const FAQAnswer = styled(motion.div)`
  padding: 0 1.5rem 1.3rem 1.5rem;
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.6;
  font-size: 1rem;
`

// Contact Support Section
const ContactContainer = styled.div`
  position: relative;
`

const ContactCard = styled.div`
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.primary},
    ${({ theme }) => theme.colors.accent}
  );
  border-radius: 20px;
  padding: 2.5rem 2rem;
  color: white;
  position: relative;
  overflow: hidden;
  box-shadow: 0 15px 35px rgba(217, 119, 6, 0.3);
`

const ContactBackground = styled.div`
  position: absolute;
  top: 0;
  right: 0;
  width: 200px;
  height: 200px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  transform: translate(50%, -50%);
`

const ContactTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.8rem;
  margin-bottom: 1rem;
  position: relative;
  z-index: 2;
  color: #fffbea;
`

const ContactText = styled.p`
  font-size: 1.1rem;
  line-height: 1.6;
  margin-bottom: 2rem;
  opacity: 0.95;
  position: relative;
  z-index: 2;
`

const ContactMethods = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
  position: relative;
  z-index: 2;
`

const ContactMethod = styled.a`
  display: flex;
  align-items: center;
  gap: 1rem;
  color: white;
  text-decoration: none;
  padding: 0.8rem 1rem;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 12px;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);

  &:hover {
    background: rgba(255, 255, 255, 0.25);
    transform: translateX(5px);
    color: #fffbea;
  }
`

const SupportHours = styled.div`
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 1.2rem;
  display: flex;
  align-items: center;
  gap: 0.8rem;
  position: relative;
  z-index: 2;
  backdrop-filter: blur(10px);
`

const ImagePlaceholder = styled.div`
  width: 100%;
  height: 200px;
  background: ${({ theme }) => theme.colors.border};
  border-radius: 16px;
  margin-top: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.text};
  opacity: 0.7;
  position: relative;
  z-index: 2;
`

const FAQContactSection = () => {
  const [openFAQ, setOpenFAQ] = useState(null)

  const faqs = [
    {
      question: 'How do I book a pooja through DivyaSeva?',
      answer:
        "Simply browse our pooja catalog, select your preferred ritual, choose a verified Pandit, pick your date and time, and complete the booking with advance payment. We'll handle all the arrangements for you.",
    },
    {
      question: 'Are all Pandits on your platform verified?',
      answer:
        'Yes, every Pandit on DivyaSeva is thoroughly verified for authenticity, knowledge of Vedic scriptures, and spiritual integrity. We ensure only qualified practitioners conduct your sacred ceremonies.',
    },
    {
      question: "What's included in the pooja service?",
      answer:
        'Our service includes a verified Pandit, all required puja materials (flowers, fruits, incense, etc.), proper setup, complete ritual performance with Sanskrit mantras, and guidance throughout the ceremony.',
    },
    {
      question: 'Can I book poojas for the same day?',
      answer:
        'Yes, we offer same-day booking based on Pandit availability. However, we recommend booking 2-3 days in advance to ensure your preferred time slot and specific requirements are met.',
    },
    {
      question: 'Do you serve areas outside major cities?',
      answer:
        'We currently serve 100+ cities across India and are rapidly expanding. Enter your location during booking to check service availability in your area.',
    },
    {
      question: 'What if I need to reschedule my booking?',
      answer:
        'You can reschedule your booking up to 24 hours before the scheduled time without any charges. For cancellations within 24 hours, a nominal fee may apply.',
    },
  ]

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index)
  }

  return (
    <Section>
      <Container>
        <Title>Need Help or Have Questions?</Title>
        <Subtitle>
          We're here to guide you through your spiritual journey with complete support
        </Subtitle>

        <ContentGrid>
          <FAQContainer>
            <FAQTitle>
              <HelpCircle size={24} />
              Frequently Asked Questions
            </FAQTitle>

            <FAQList>
              {faqs.map((faq, index) => (
                <FAQItem key={index}>
                  <FAQQuestion onClick={() => toggleFAQ(index)}>
                    {faq.question}
                    <ChevronIcon
                      animate={{ rotate: openFAQ === index ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronDown size={20} />
                    </ChevronIcon>
                  </FAQQuestion>

                  <AnimatePresence>
                    {openFAQ === index && (
                      <FAQAnswer
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        {faq.answer}
                      </FAQAnswer>
                    )}
                  </AnimatePresence>
                </FAQItem>
              ))}
            </FAQList>
          </FAQContainer>

          <ContactContainer>
            <ContactCard>
              <ContactBackground />

              <ContactTitle>Need Personal Assistance?</ContactTitle>
              <ContactText>
                Our spiritual support team is always ready to help you with bookings, ritual
                questions, or any guidance you need for your ceremonies.
              </ContactText>

              <ContactMethods>
                <ContactMethod href="tel:+911234567890">
                  <Phone size={20} />
                  <div>
                    <div style={{ fontWeight: '600' }}>Call Us</div>
                    <div style={{ fontSize: '0.9rem', opacity: '0.9' }}>+91 12345 67890</div>
                  </div>
                </ContactMethod>

                <ContactMethod href="mailto:support@divyaseva.in">
                  <Mail size={20} />
                  <div>
                    <div style={{ fontWeight: '600' }}>Email Support</div>
                    <div style={{ fontSize: '0.9rem', opacity: '0.9' }}>support@divyaseva.in</div>
                  </div>
                </ContactMethod>

                <ContactMethod href="#" onClick={() => alert('Open WhatsApp chat')}>
                  <MessageCircle size={20} />
                  <div>
                    <div style={{ fontWeight: '600' }}>WhatsApp Chat</div>
                    <div style={{ fontSize: '0.9rem', opacity: '0.9' }}>Instant Support</div>
                  </div>
                </ContactMethod>
              </ContactMethods>

              <SupportHours>
                <Clock size={20} />
                <div>
                  <div style={{ fontWeight: '600' }}>Support Hours</div>
                  <div style={{ fontSize: '0.9rem', opacity: '0.9' }}>24/7 Available for You</div>
                </div>
              </SupportHours>

              {/* <ImagePlaceholder>Support Team Image Placeholder</ImagePlaceholder> */}
            </ContactCard>
          </ContactContainer>
        </ContentGrid>
      </Container>
    </Section>
  )
}

export default FAQContactSection
