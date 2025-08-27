import React from 'react';
import styled from 'styled-components';
import { Facebook, Instagram, X, Phone, Mail } from 'lucide-react';

const FooterContainer = styled.footer`
  background: ${({ theme }) => theme.colors.cardBg};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.text};
  padding: 2.2rem 0 1.2rem 0;
  text-align: center;
`;

const Links = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  justify-content: center;
  margin-bottom: 1.2rem;
`;

const Item = styled.a`
  color: ${({ theme }) => theme.colors.accent};
  font-size: 1.1rem;
  text-decoration: none;
  margin: 0 0.5rem;
  display: inline-flex;
  align-items: center;
  gap: 0.2rem;
  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const Socials = styled.div`
  margin: 1rem 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.2rem;
`;

const Copyright = styled.div`
  font-size: 0.96rem;
  color: ${({ theme }) => theme.colors.text};
  margin-top: 0.8rem;
`;

const Footer = () => (
  <FooterContainer>
    <Links>
      <Item href="/about">About</Item>
      <Item href="/poojas">Poojas</Item>
      <Item href="/pandits">Pandits</Item>
      <Item href="/contact">Contact</Item>
      <Item href="mailto:info@divyaseva.in">
        <Mail size={16} />
        info@divyaseva.in
      </Item>
      <Item href="tel:+911234567890">
        <Phone size={16} />
        +91 12345 67890
      </Item>
    </Links>
    <Socials>
      <Item href="#">
        <Facebook size={20} />
      </Item>
      <Item href="#">
        <Instagram size={20} />
      </Item>
      <Item href="#">
        <X size={20} />
      </Item>
    </Socials>
    <Copyright>
      © {new Date().getFullYear()} DivyaSeva. All Rights Reserved.
    </Copyright>
  </FooterContainer>
);

export default Footer;
