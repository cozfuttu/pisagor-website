import { Layout, SlideProps, Slider, Text } from 'components'
import React from 'react'
import styled from 'styled-components'
import Slide from './Slide'

const SLIDES_DATA: SlideProps[] = [
  {
    imageUri: 'polypulsar_gamma',
    title: 'Pulsar Farms',
    details: "What is Pulsar Farm? \n\n\nPulsar Farm is a layered Yield Farming project. \nLayered project is a system built in farms to prevent the investors from losing all their funds in the case of a dump. Majority of the yield farms die in hours or in days at best. What Pulsar is trying to build a farm which will last forever; however, achieving this goal is not easy and will take time. \nHere is the roadmap for what Pulsar Farm has accomplished so far: https://pulsarfarm.gitbook.io/gamma-polypulsar/roadmap/roadmap \n\nPolypulsar project has been by far the most successful one on Polygon network in terms of deflationary mechanisms. During the beta layer, burn rates stayed above 60%,when the layer is finished, the price of tokens were 9x higher than the day it started. In other words, it is proven the ability to control inflation with Pulsar's hybrid model.\nGamma Polypulsar is a hybrid platform for yield farming and blockchain gaming. This is the 4th layer in Pulsar's journey to create an MMORPG game on blockchain. \n\nAs Pisagor Development what we did in this project:\nIn Software Developer Team Lead role;\nDeveloped Software for desktop and mobile operating systems including:\n- Defi + 3 Games\n- Masterchef\n- Specialized Token\n- 2 PvE NFT Games( Polygalactic Hunter, Bounty Hunter)\n- 1 PvP NFT Game(PulsarArena)\n- Website\n- Interstellar Pools",
  },
  {
    imageUri: 'icecolony',
    title: 'Ice Colony',
    details: 'What is Ice Colony? \n\n\nIce Colony is a gamified NFT project offering a wide variety of utilities with its NFTs such as yield farming, seigniorage and play to earn games. The project aims to adapt the models of successful projects and build new features on them using ERC-721 and ERC-1155 NFT standards.\nUsers in the first phase will be able to build ICE (Insentient Celestial Excavator) using the factories on the planet and send them to mine asteroids in the space. This phase is now over.\n\nIn the second phase of the project, ICE token rewards will be converted into NFTs.\nIn the second phase of the project, ICE token rewards will be converted into NFTs.\nAnd the forth phase will offer a play-to-earn game for the NFT collection.\n\nAs Pisagor Development what we did in this project:\nIn Software Developer role;\nDesigned reusable and reliable code for project needs such as:\nStage 1 :\n- Factories\n- Mines\n- Token\nStage 2 :\n- Token URI Oracle}\n- Tomb system with NFT Contracts\n- NFT and Token Staking\n- Exchange\n- 2 Tokens\n- 2 NFTs',
  },
  {
    imageUri: 'ravcube',
    title: 'Ravcube',
    details: 'What is RavCube Finance ?\n\n\nRavcube Finance is the first algorithmic stable token pegged to Cardano on Milkomeda side chain.\nThe protocol aims to offer the security of battle-tested algorithmic stable token protocols for Cardano users and bring ADA a new utility on Milkomeda side chain.\n\nThe mission of Ravcube is to trigger the growth in Milkomeda utilizing Cardano holders and attract more protocols in to this baby chain with 67m TVL as of April 23, 2022.\nRoadmap of the project: https://docs.ravelin.finance/roadmap\n\nAs Pisagor Development what we did in this project:\nIn Software Development Consultant role;\nCollaborated with project managers to select ambitious but realistic coding with milestones\nCollaborated with project managers to select ambitious but realistic coding with milestones\nUpdated old code bases to modern development standarts, improving functionality.\n- Tomb Fork\n- Consultant and Audit Services',
  },
  {
    imageUri: 'battlemancers',
    title: 'Battlemancers',
    details: 'What is Battlemancers?\n\n\nBattleMancers is a real-time-strategy tower defense game developed in Unity and integrated to blockchain via Ethereum Network. The game can be played in 1v1 or 2v2 modes where players aim to defend their towers while destroying their opponent’s base. Victory in these matches rewards the player with a lootbox containing the in-game reward token, BattleMancer Coin (BTMC); consumable items; and NFT cards. This fast-paced game is suitable for hardcore and causal players alike.\nBattleMancers offers free-to-play and play-to-earn options which can be played on Android, IOS or PC. The game aims to offer a universally entertaining experience to attract millions of players including those outside the crypto world.\nDetailed information about Battlemancers : https://www.battlemancers.com/pitchdeck.pdf\n\nAs Pisagor Development what we did in this project:\nIn Software Developer Team Lead role;Recruited technical subject matter experts to plan and monitor software development teams through phases of project completion.\nDesigned dedection systems and basically worked on security of the project.\nDesigned dedection systems and basically worked on security of the project.\n- Game contract\n- 2 Tokens\n- Game NFTs\n- Web3 development for off chain - on chain connection (4 different systems)\n- Database servers\n- Website\n- Marketplace\n- Battlemancer NFTs\n- Lock to use in game\n- Rent for seasons\n- Mint Game NFTs',
  }
]

const Cont = styled.div`
  max-width: 90vw;
`

const Projects: React.FC = () => {
  const slides = SLIDES_DATA.map((slideData) => (
    <Slide imageUri={slideData.imageUri} title={slideData.title} details={slideData.details} />
  ))

  return (
    <Layout style={{ flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
      <Text variant='xl' color='primary' bold>Good Work Requires <b>Hard Work</b></Text>
      <Text>We have completed many projects being as Pisagor Development Team. <br /> We’ve been always proud of the work completed like we’ll be in the work you’ll give. <br /> We helped other people to complete their desired projects, and we’re ready to complete your desires as well.</Text>
      <Cont>
        <Slider slides={slides} scrollbar />
      </Cont>
    </Layout>
  )
}

export default Projects