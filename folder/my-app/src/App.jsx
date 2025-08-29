import Button from "./Button"

function App() {
  return (
    <>
      <div className="flex justify-center items-center h-screen bg-[#d5d5f0]">

        <div className="w-fit h-fit rounded-[42px] bg-white">

          <div className="w-full h-[210px] rounded-t-[38px] bg-[#f2f2fb]"></div>

          <div className="grid grid-cols-4 grid-rows-5 gap-2 w-[276px] h-[340px] p-2">
            <Button name={'AC'} />
            <Button name={'+/-'} />
            <Button name={'%'} />
            <Button name={'÷'} />
            <Button name={'7'} />
            <Button name={'8'} />
            <Button name={'9'} />
            <Button name={'×'} />
            <Button name={'4'} />
            <Button name={'5'} />
            <Button name={'6'} />
            <Button name={'-'} />
            <Button name={'1'} />
            <Button name={'2'} />
            <Button name={'3'} />
            <Button name={'+'} />
            <Button name={'0'} />
            <Button name={'.'} />
            <Button name={'='} />
          </div>

        </div>

      </div>
    </>
  )
}

export default App
