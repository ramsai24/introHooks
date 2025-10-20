import {useState} from 'react'
import {
  MainContainer,
  NameInput,
  MsgContent,
  NameText,
} from './styledComponents'

const GreetUser = () => {
  const [name, setName] = useState('')
  console.log('Component re-rendered')
  console.log(name, 'name')

  const onChangeName = e => {
    setName(e.target.value)
  }

  return (
    <MainContainer>
      <NameInput
        type="text"
        onChange={onChangeName}
        value={name}
        placeholder="Your name"
      />
      <MsgContent>
        Hello <NameText>{name}</NameText>
      </MsgContent>
    </MainContainer>
  )
}

export default GreetUser
