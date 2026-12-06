import styled from 'styled-components'
import Logo from './Logo'
import { EMAIL, PHONE_DISPLAY, PHONE_LINK } from '../utils/contact'

const FooterWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  gap: 2rem;
  font-size: 1.4rem;
  color: var(--color-grey-900);
`

const LogoWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 1.6rem;
`

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  text-align: right;
  color: #000;
`

const ContactLink = styled.a`
  color: inherit;
  text-decoration: none;
  margin-bottom: 0.2rem;
`

const MobileFooter = () => {
  return (
    <FooterWrapper>
      <LogoWrapper>
        <Logo size="8rem"/>
      </LogoWrapper>
      <ContactInfo>
        <ContactLink href={PHONE_LINK}>{PHONE_DISPLAY}</ContactLink>
        <ContactLink href={`mailto:${EMAIL}`}>{EMAIL}</ContactLink>
        <div style={{ fontSize: '1.2rem', color: '#888', marginTop: '0.4rem' }}>Fatih AY tarafından yapılmıştır</div>
      </ContactInfo>
    </FooterWrapper>
  )
}

export default MobileFooter
