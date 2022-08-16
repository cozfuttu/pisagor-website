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
  display: grid;
  grid-template-columns: repeat(21, 1fr);
  grid-template-rows: repeat(8, 1fr);
  flex: 1;
  padding: 3.2rem;

/*   & > div {
    grid-column: auto / span 4;
  } */

  & > div {
    grid-column-end: span 6;
    grid-row-end: span 5;
  }

  & > :nth-child(1) {
    grid-row-start: 1;
    grid-column-start: 1;
    :hover {
      transform: translate3d(60%, 10rem, 5rem) scale(1.5);
    }
  }

  & > :nth-child(2) {
    grid-row-start: 1;
    grid-column-start: 6;
    :hover {
      transform: translate3d(17%, 10rem, 5rem) scale(1.5);
    }
  }

  & > :nth-child(3) {
    grid-row-start: 1;
    grid-column-start: 10;
    :hover {
      transform: translate3d(-34%, 10rem, 5rem) scale(1.5);
    }
  }

  & > :nth-child(4) {
    grid-row-start: 1;
    grid-column-start: 15;
    :hover {
      transform: translate3d(-50%, 10rem, 5rem) scale(1.5);
    }
  }

  & > :nth-child(5) {
    grid-row-start: 4;
    grid-column-start: 3;
    :hover {
      transform: translate3d(5rem, -10rem, 5rem) scale(1.5);
    }
  }

  & > :nth-child(6) {
    grid-row-start: 4;
    grid-column-start: 8;
    :hover {
      transform: translate3d(0, -10rem, 5rem) scale(1.5);
    }
  }

  & > :nth-child(7) {
    grid-row-start: 4;
    grid-column-start: 13;
    :hover {
      transform: translate3d(-5rem, -10rem, 5rem) scale(1.5);
    }
  }
`

const Cards = () => {
  const cards = CARD_INFO.map((card) => <ServiceCard key={card.imageUri} type={card.type} imageUri={card.imageUri} title={card.title} description={card.description} />)
  return (
    <CardGrid2>
      {cards}
    </CardGrid2>
  )
}

export default Cards