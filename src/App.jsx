import { useState } from "react";
import axios from "axios"
import * as XLSX from "xlsx"

function App() {
  const [msg, setmsg] = useState()
  const [status, setstatus] = useState(false)
  const [emailList, setemailList] = useState("")
  return (
    <div>
      <div className="bg-blue-950 text-white text-center ">
        <h1 className="text-2xl font-medium px-6 py-4">BulkMail</h1>
      </div>

      <div className="bg-blue-800 text-white text-center ">
        <h1 className=" font-medium  px-6 py-4">We can help your business with sending multiple emails at once</h1>
      </div>

      <div className="bg-blue-600 text-white text-center ">
        <h1 className=" font-medium  px-6 py-5">Drag and Drop</h1>
      </div>

      <div className="bg-blue-400 flex flex-col items-center text-black px-5 py-3">
        <textarea onChange={(event) => { setmsg(event.target.value) }} value={msg} className="w-[80%] h-32 py-2  outline-none px-2 border-black rounded-md " placeholder="Enter the email text ...."></textarea>
        <div>
          <input type="file" className="border-4 border-dashed py-4 px-4 mt-5 mb-5 " onChange={(event) => {
            const file = (event.target.files[0])
            const redader = new FileReader();
            redader.onload = function (e) {
              const data = e.target.result
              const workbook = XLSX.read(data, { type: "binary" })
              const sheetname = workbook.SheetNames[0]
              const worksheet = workbook.Sheets[sheetname]
              const emailList = XLSX.utils.sheet_to_json(worksheet, { header: "A" })
              console.log(emailList)
              const nodemail = emailList.map((item) => { return item.A })
              console.log(nodemail)
              setemailList(nodemail)
            }
            redader.readAsBinaryString(file)
          }} />
        </div>
        <p>Total Emails in the file :{emailList?.length || 0}</p>

        <button onClick={() => {
          setstatus(true)
          setmsg("")
          axios.post(
            'https://bulkmail-backend-hytn.onrender.com/sendmail',
            { msg: msg, emailList: emailList }
          )
            .then((data) => {

              if (data.data == true) {
                alert("email send")
                setstatus(false)
              }
              else {
                alert("failed")
              }
            })

        }
        } className="bg-blue-950 mt-2 py-2 px-2 text-white font-medium rounded-md w-fit">{status ? "Sending..." : "send"}</button>

      </div>

      <div className="bg-blue-300 text-white text-center p-8 "></div>

      <div className="bg-blue-200 text-white text-center p-8 "></div>

      <div className="bg-blue-100 text-white text-center p-8 "></div>


    </div>
  )
}


export default App;
