import { Button, Flex, Input, Layout, Text } from 'components'
import React, { ChangeEvent, useState } from 'react'
import styled from 'styled-components'

const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2rem;
  flex: 0.6;
  max-width: 35%;
  min-width: 250px;

  & > button {
    align-self: flex-start;
  }
`

const initialInputState = {
  name: "",
  email: "",
  company: "",
  subject: "",
  message: "",
  howDidYouHear: "",
}

const Contact = () => {
  const [inputState, setInputState] = useState(initialInputState)
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInputState({
      ...inputState,
      [e.target.name]: e.target.value
    })
  }
  return (
    <Layout style={{ flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', maxHeight: 'initial' }}>
      <Flex flexDirection='column' justifyContent='space-between' flex={1} style={{ maxWidth: '50%', minWidth: '330px' }} gap={2}>
        <Text variant='xl' color='primary' bold>Would you like to talk to us?</Text>
        <Text fontSize={4.8} color='primary'>Let's do it.</Text>
        <Text>Pisagor Development is a leading enterprise Blockchain development and consulting firm.</Text>
        <Text>The foundation of Pisagor Development dates back to late summer of 2019. Since then, our journey began to bring security
          and efficiency to projects with highly skilled and experienced team. </Text>
      </Flex>
      <StyledForm action="https://formsubmit.co/e0be9defe942066c213071f250852188" method="POST">
        <Input label="Name" name="name" id="name" placeholder='Albus Percival Wulfric Dumbledore' onChange={handleChange} value={inputState.name} required />
        <Input label="Email" name="email" id="email" placeholder='Albus@gmail.com' onChange={handleChange} value={inputState.email} required />
        <Input label="Company Name" name="company" id="company" placeholder='Hogmarts' onChange={handleChange} value={inputState.company} />
        <Input label="Subject" name="subject" id="subject" onChange={handleChange} value={inputState.subject} required />
        <Input label="Message" name="message" id="message" onChange={handleChange} value={inputState.message} required />
        <Input label="How Did You Hear About Us?" name="howDidYouHear" id="howDidYouHear" onChange={handleChange} value={inputState.howDidYouHear} />
        <input type="hidden" name="_subject" value="New submission!" />
        <input type="hidden" name="_captcha" value="false" />
        <Button variant='primary' type="submit">Submit</Button>
      </StyledForm>
    </Layout>
  )
}

export default Contact