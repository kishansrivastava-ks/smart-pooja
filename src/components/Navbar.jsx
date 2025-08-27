import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { Flame, User, Calendar, Phone, BookA } from 'lucide-react';

const Nav = styled.nav`
  background: ${({ theme }) => theme.colors.primary};
  color: white;
  padding: 0.75rem 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  display: flex;
  justify-content: center;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 50;
`;

const NavContainer = styled.div`
  width: 92vw;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Brand = styled(Link)`
  display: flex;
  align-items: center;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 2rem;
  color: white;
  gap: 0.5rem;
  text-decoration: none;
  letter-spacing: 0.02em;
`;

const NavLinks = styled.div`
  display: flex;
  gap: 1.5rem;
`;

const NavItem = styled(Link)`
  color: white;
  font-size: 1rem;
  text-decoration: none;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 0.45rem;
  transition: color 0.2s;
  &:hover {
    color: ${({ theme }) => theme.colors.accent};
  }
`;

const Navbar = () => (
  <Nav>
    <NavContainer>
      <Brand to="/">
        <Flame size={28} />
        DivyaSeva
      </Brand>
      <NavLinks>
        <NavItem to="/">
          <BookA size={20} />
          Poojas
        </NavItem>
        <NavItem to="/pandits">
          <User size={20} />
          Pandits
        </NavItem>
        <NavItem to="/booking">
          <Calendar size={20} />
          Book
        </NavItem>
        <NavItem to="/about">About</NavItem>
        <NavItem to="/contact">
          <Phone size={20} />
          Contact
        </NavItem>
      </NavLinks>
    </NavContainer>
  </Nav>
);

export default Navbar;
