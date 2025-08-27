import { createGlobalStyle } from 'styled-components'

export const theme = {
  colors: {
    primary: '#D97706', // Saffron/Deep Yellow
    accent: '#B91C1C', // Auspicious Red
    background: '#FFF8ED', // Subtle Cream
    text: '#3A2C0D', // Deep Brown for text
    border: '#E2C293',
    cardBg: '#FEF3C7',
  },
  fonts: {
    heading: "'Merriweather', serif",
    body: "'Open Sans', sans-serif",
  },
  borderRadius: '12px',
  transition: '0.3s cubic-bezier(0.4,0,0.2,1)',
}

export const GlobalStyles = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
  }
  body {
    margin: 0;
    font-family: ${theme.fonts.body};
    background: ${theme.colors.background};
    color: ${theme.colors.text};
    transition: background ${theme.transition}, color ${theme.transition};

    &::-webkit-scrollbar {
      display: none;
    }
  }
  h1, h2, h3, h4, h5, h6 {
    font-family: ${theme.fonts.heading};
    color: ${theme.colors.primary};
    letter-spacing: 0.02em;
  }
  a {
    color: ${theme.colors.accent};
    text-decoration: none;
    transition: color ${theme.transition};
    &:hover {
      color: ${theme.colors.primary};
    }
  }
`
