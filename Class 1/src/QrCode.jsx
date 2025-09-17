import { useState } from "react"

const QrCode = () => {
    const [img,setImg]=useState("");
    const [loading,setLoading] = useState(false);
    const [qrdata,setqrdata] = useState("")
    const[sizedata,setsizedata] = useState("");
    async function GenrateQr(){
        setLoading(true);
        try{
            const url = `https://api.qrserver.com/v1/create-qr-code/?size=${sizedata}x${sizedata}&data=${encodeURIComponent(qrdata)}` ;
            setImg(url);
        }
        catch(error){
            console.error("Error while genrating Qr",error);
        }
        finally{
            setLoading(false);
        }
    }
    function downloadQr(){
        fetch(img).
        then((response)=> response.blob()).
        then((blob)=>{
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = "qrimg.png";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }).catch((error)=>{
            console.error(error);
        })
    }
  return (
    <div className="app-container">
        <h1>QR CODE GENRATOR</h1>
        {loading && <p>Please wait while Loading</p>}
        {img && <img  className = "qr-code-image" src = {img} />}
        
      <div>
        <label htmlFor="dataInput" className="input-label">Data For Qrcode</label>
        <input type="text" id="dataInput" placeholder="Enter data for Qr code"
        onChange={(e)=>{
            setqrdata(e.target.value);
        }} />
        <label htmlFor="sizeInput" className="input-label">Image size(e.g 150)</label>
        <input type="text" id="sizeInput" placeholder="Enter size" onChange={(e)=>{
            setsizedata(e.target.value);
        }}/>
        <button className="genrate-button" disabled = {loading} onClick={GenrateQr}>Generate Qr code</button>
        <button className="download-button" onClick={downloadQr} >Download Qr code</button>
      </div>
      <p className="footer">Designed by<a href="https://google.com"> me</a> </p>
    </div>
  )
}

export default QrCode
