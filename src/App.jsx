import './App.css'
import { Button } from './customcomponent/Button'
import { Input } from './customcomponent/Input'
import { Image } from './customcomponent/Image'

import { Login } from './page/Login'
import { Sidebar } from './customcomponent/sidebar'

function App() {

  return(
    <div className='relative flex flex-col items-center justify-center place-items-center gap-8' >
      <Sidebar />
      <Image src="Side Image.png" alt="Side Image"/>
      <div>
      <Input placeholder="Enter text here..." onChange={(e) => console.log(e.target.value)} />
      <Button onClick={()=>console.log("hello")} children="Click Me"/></div>
      <Login/>

    </div>
  )


}

export default App
