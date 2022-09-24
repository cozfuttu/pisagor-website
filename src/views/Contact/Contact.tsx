import { Button, Flex, Form, Input, Layout, Text, Divider, Textarea } from 'components'
import { Dropdown } from 'components/Dropdown'
import useBreakpoints from 'hooks/useBreakpoints'
import React, { ChangeEvent, useState } from 'react'

const options = [
  {
    label: "Private Chains",
    value: "private_chains",
  },
  {
    label: "Advertisement",
    value: "advertisement",
  },
  {
    label: "Design",
    value: "design",
  },
  {
    label: "DAO",
    value: "dao",
  },
  {
    label: "Web3 Development",
    value: "web3_dev",
  },
  {
    label: "Smart Contracts",
    value: "smart_contracts",
  },
  {
    label: "Gaming",
    value: "gaming",
  },
  {
    label: "Other",
    value: "other",
  },
]

const initialInputState = {
  name: "",
  email: "",
  company: "",
  subject: options[0].value,
  message: "",
  howDidYouHear: "",
}

const Contact = () => {
  const { isM } = useBreakpoints()

  const [inputState, setInputState] = useState(initialInputState)

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setInputState({
      ...inputState,
      [e.target.name]: e.target.value
    })
  }

  return (
    <Layout style={{ flexDirection: isM ? 'column' : 'row', alignItems: 'center', justifyContent: 'center', maxHeight: 'initial' }}>
      <Flex flexDirection='column' justifyContent='space-between' flex={1} style={{ maxWidth: '50%', minWidth: '280px' }} gap={2}>
        <Text variant='xl' color='primary' bold>Would you like to talk to us?</Text>
        <Text fontSize={4.8} color='primary'>Let's do it.</Text>
        <Text>Pisagor Development is a leading enterprise Blockchain development and consulting firm.</Text>
        <Text>The foundation of Pisagor Development dates back to late summer of 2019. Since then, our journey began to bring security
          and efficiency to projects with highly skilled and experienced team. </Text>
      </Flex>
      <Divider vertical={!isM} fullWidth={isM} />
      <Form action="https://formsubmit.co/e0be9defe942066c213071f250852188" method="POST">
        <Input label="Name *" name="name" id="name" onChange={handleChange} value={inputState.name} required />
        <Input label="Email *" name="email" id="email" onChange={handleChange} value={inputState.email} required />
        <Input label="Company Name" name="company" id="company" onChange={handleChange} value={inputState.company} />
        <Dropdown options={options} label="Subject *" name="subject" id="subject" onChange={handleChange} value={inputState.subject} required />
        <Textarea label="Message *" name="message" id="message" onChange={handleChange} value={inputState.message} required />
        <Input label="How Did You Hear About Us?" name="howDidYouHear" id="howDidYouHear" onChange={handleChange} value={inputState.howDidYouHear} />
        <input type="hidden" name="_subject" value="New submission!" />
        <input type="hidden" name="_captcha" value="false" />
        <Button variant='primary' type="submit">Submit</Button>
      </Form>
    </Layout>
  )
}

export default Contact