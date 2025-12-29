import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from "axios";
import * as XLSX from "xlsx";


function App() {
  
  const [msg,setmsg] = useState("")
  const [status,setstatus] = useState(false)
  const [emailList,setEmailList] = useState([])

  function handlemsg(evt)
  {
    setmsg(evt.target.value)
  }

  function handlefile(event)
  {
      const file = event.target.files[0]
      console.log(file)

    const reader = new FileReader()

reader.onload = function(e) {
  const data = new Uint8Array(e.target.result);
  const workbook = XLSX.read(data, { type: "array" });
  const sheetName = workbook.SheetNames[0]; // safe now
  const worksheet = workbook.Sheets[sheetName];
  const emailList = XLSX.utils.sheet_to_json(worksheet,{header:"A"});
  const totalemail = emailList.map(function(item){return item.A})
console.log(totalemail)
setEmailList(totalemail)
};
reader.readAsArrayBuffer(file); // important!

  }

  function send()
  {
    setstatus(true)
    axios.post("http://localhost:5000/sendmail",{msg:msg,emailList:emailList})
    .then(function(data)
  {
    if(data.data === true)
    {
      alert("Email Sent Seccessfully")
    }
    else{
      alert("Failed")
    }
  })
  }

  return (
    <div>
      <div className="bg-blue-950 text-white text-center">
        <h1 className="text-2xl font-medium px-5 py-7">BulkMail</h1>

      </div>
      <div className="bg-blue-600 text-white text-center">
        <h1 className="font-medium px-5 py-7">We can help your business with sending multiple email at once</h1>

      </div>
      <div className="bg-blue-300 text-white text-center">
        <h1 className="font-medium px-5 py-3">Drag and Drop</h1>

      </div>

      <div className="bg-blue-200 flex flex-col items-center text-black px-5 py-3">
        <textarea
        onChange={handlemsg} value={msg}
        className="bg-white w-[80%] h-32 outline-none px-2 border border-black rounded-md" placeholder='Ender the Email Text....'></textarea>

        <div className='text-center'>

          <input type="file"
          onChange={handlefile}
          className="border-4 border-dashed py-4 px-4 my-2" />
          
        </div>
        <p>Total Email in the file: {emailList.length}</p>

        <button
        onClick={send}
        className="bg-blue-950 py-3 px-6 text-white my-4 rounded-2xl"
        >{status?"Sending...":"Send"}</button>
      </div>

      <div className="bg-blue-300 text-white p-8 text-center">
       
      </div>

      <div className="bg-blue-600 p-8 text-white text-center">
        
      </div>


    </div>
  )
}

export default App
