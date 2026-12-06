import { useState, useEffect } from 'react'
import { useChildrenParkProducts } from '../features/childrenParkProducts/useChildrenParkProducts'
import ChildrenParkProductInformation from '../features/childrenParkProducts/ChildrenParkProductInformation'
import { useParams } from 'react-router-dom'
import Spinner from '../ui/Spinner'
import styled from 'styled-components'
import { thumbProps } from '../utils/images'

const Container = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  align-items: center;
  justify-content: center;
  width: 100%;
  margin: 0;
`

const RowContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  margin: 0;
  & > *:not(:last-child) {
    margin-bottom: 8px;
  }
`

const Content = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding: 10px;

  @media (min-width: 800px) {
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
`

const ImageContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center; 
  width: 100%;
  margin: 0;

  @media (min-width: 800px) {
    flex-direction: row;
    justify-content: center;
    align-items: center;
  }
`;

const MainImage = styled.img`
  max-width: 100%;
  max-height: 500px;
  align-items: center;
  justify-content: center;

  @media (min-width: 800px) {
    max-width: 70%;
    margin-left: 20px;
  }
`

const ThumbnailsContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 8px;
  overflow-x: auto;
  margin-top: 10px;
  width: 100%;
  max-height: 400px;
  padding-top: 10px;

  @media (min-width: 800px) {
    flex-direction: column;
    margin-top: 0;
    overflow-y: auto;
    width: 100px;
  }
`;


const Thumbnail = styled.img`
  width: 60px;
  height: 60px;
  object-fit: cover;
  margin-right: 10px;
  cursor: pointer;
  border: 2px solid ${props => (props.$isSelected ? '#007bff' : 'transparent')};
  border-radius: 5px;

  &:hover {
    opacity: 0.7;
  }

  @media (min-width: 800px) {
    width: 60px;
    height: 60px;
    margin-right: 0;
    margin-bottom: 10px;
  }
`

const Text = styled.p`
  font-size: 1.2rem;
  margin-top: 10px;
  text-align: left;
  max-width: 100%;

  @media (min-width: 800px) {
    text-align: left;
    margin-left: 40px;
    margin-top: 0;
    max-width: 600px;
  }
`

function ChildrenParkProduct () {
  const { categoryName, itemName } = useParams()
  const [isMobile, setIsMobile] = useState(false)
  const { products, isLoading, error } = useChildrenParkProducts()
  const [selectedImage, setSelectedImage] = useState('')

  const categoryData = products?.find(
    product => product.category === categoryName
  )
  const itemData = categoryData?.items.find(item => item.name === itemName)

  const mainImage = selectedImage || itemData?.url

  const handleThumbnailClick = url => {
    setSelectedImage(url)
  }

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 800)
    }

    handleResize()
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  if (isLoading) return <Spinner />
  if (error) return <div>Resimleri yüklerken hata oluştu</div>

  return (
    <Container>
      {itemData ? (
        <Content>
          <RowContainer>
            <ImageContainer>
              <ThumbnailsContainer>
                {itemData.subUrls?.map((url, index) => (
                  <Thumbnail
                    key={index}
                    {...thumbProps(url)}
                    alt={`${itemData.name} - görsel ${index + 1}`}
                    $isSelected={mainImage === url}
                    onClick={() => handleThumbnailClick(url)}
                  />
                ))}
              </ThumbnailsContainer>
              <MainImage src={mainImage} alt={itemData.name} />
            </ImageContainer>
            <ChildrenParkProductInformation
              item={itemData}
              isMobile={isMobile}
            ></ChildrenParkProductInformation>
          </RowContainer>
        </Content>
      ) : (
        <Text>Ürün bulunamadı.</Text>
      )}
    </Container>
  )
}

export default ChildrenParkProduct
