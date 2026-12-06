import styled from "styled-components";

import { useMoveBack } from "../hooks/useMoveBack";
import Heading from "../ui/Heading";
import Button from "../ui/Button";

const StyledPageNotFound = styled.main`
  height: 100vh;
  background-color: var(--color-grey-50);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4.8rem;
`;

const Box = styled.div`
  /* box */
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);

  padding: 4.8rem;
  flex: 0 1 96rem;
  text-align: center;

  & h1 {
    margin-bottom: 3.2rem;
  }
`;

function PageNotFound() {
  const moveBack = useMoveBack();

  return (
    <StyledPageNotFound>
      {/* Olmayan adreslerin Google'da ayrı sayfa gibi dizine eklenmesini engeller. */}
      <title>Sayfa bulunamadı | Aksoy Park</title>
      <meta name="robots" content="noindex" />
      <Box>
        <Heading as="h1">
          Aradığınız sayfa bulunamadı 😢
        </Heading>
        <Button onClick={moveBack} size="large">
          &larr; Geri dön
        </Button>
      </Box>
    </StyledPageNotFound>
  );
}

export default PageNotFound;
