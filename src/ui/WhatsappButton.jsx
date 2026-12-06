import styled from 'styled-components';
import { FaWhatsapp } from 'react-icons/fa';
import { WHATSAPP_URL } from '../utils/contact';

const WhatsappButtonStyled = styled.a`
  background-color: #25D366;
  color: #fff;
  border: none;
  border-radius: 50%;
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 24px;
  margin-bottom: 10px;
  text-decoration: none;
`;

function WhatsappButton() {
  return (
    <WhatsappButtonStyled
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp ile iletişime geç"
    >
      <FaWhatsapp />
    </WhatsappButtonStyled>
  );
}

export default WhatsappButton;
