import { Slider } from "components";
import useBreakpoints from "hooks/useBreakpoints";
import styled from "styled-components";
import ServiceCard, { CardProps } from "./ServiceCard";

const CARD_INFO: CardProps[] = [
  {
    type: 'Blockchain',
    imageUri: 'private_chain',
    title: 'Private Chains',
    description: 'Under Your Control',
  },
  {
    type: 'Marketing',
    imageUri: 'advertisement',
    title: 'Advertisement',
    description: 'Effective and Influential',
  },
  {
    type: 'UI/UX',
    imageUri: 'design',
    title: 'Design',
    description: 'Creative and Original',
  },
  {
    type: 'Blockchain',
    imageUri: 'everything',
    title: 'DAO',
    description: 'Decentralized and Fair',
  },
  {
    type: 'Blockchain',
    imageUri: 'web3',
    title: 'Web3 Development',
    description: 'Fast and Efficient',
  },
  {
    type: 'Blockchain',
    imageUri: 'smart_contract',
    title: 'Smart Contracts',
    description: 'Secure and Optimized',
  },
  {
    type: 'Gaming',
    imageUri: 'gaming',
    title: 'Gaming',
    description: 'Entertaining and Addictive',
  },
]

const CardGrid2 = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  padding: 3.2rem;
  flex: 1;

  & > div {
    margin-left: -40px;
    margin-top: -20px;
  }
`

const Cards = () => {
  const { isM } = useBreakpoints()
  const cards = CARD_INFO.map((card) => <ServiceCard key={card.imageUri} type={card.type} imageUri={card.imageUri} title={card.title} description={card.description} />)

  if (!isM) {
    return (
      <CardGrid2>
        {cards}
      </CardGrid2>
    )
  }

  return (
    <div style={{ maxWidth: '250px', alignSelf: 'center' }}>
      <Slider slides={cards} centeredSlides pagination nav />
    </div>
  )
}

export default Cards