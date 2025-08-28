
export default function TipInput({
    billAmount,
    setBillAmount,
    tipPercent,
    setTipPercent,
    numberOfPerson,
    setNumberOfPerson,
}) {

    return (
        <div className="section1" style={{height:"100%",width:"100%" , backgroundColor:"lightcyan" ,marginBottom:"1700px",marginTop:"-20px" , marginBottom:"700px",display:"flex",alignItems:"center",paddingBottom:'520px'}}>
            <div className="row">
                 <div style={{marginLeft:"700px"}}>
                <h2 style={{marginTop:"150px",fontFamily:"sans-serif",gap:"10px"}}>SPLI</h2>
                <h2>TTER</h2>
                </div>
                 <div className='container' style={{height:"400px",width:"800px",backgroundColor:"white",borderRadius:'20px',marginLeft:"400px"}} >
                <p style={{marginLeft:"50px"}}>Bill</p>
                <input style={{border : "0px",marginLeft:"50px",backgroundColor:"lightgray", borderRadius:"5px",height:"30px",width:'400px'}}
                    type='number'
                    value={billAmount}
                    placeholder="$"
                    onChange={(e) => { setBillAmount(e.target.value) }}/>
         
            <div className="row" style={{}}>
                <p style={{marginLeft:"50px"}}>Select Tip %</p>
                <ul>
                    <button style={{backgroundColor:"lightgray", borderRadius:"5px",border:'none',backgroundColor:"darkgreen",height:"40px",width:'70px',color:"white"}} onClick={(e) => {
                        setTipPercent('5');
                        document.querySelector(".select").classList.remove("select");
                        e.target.classList.add("select");
                    }}>5%</button>
                    <button style={{marginLeft:"10px",backgroundColor:"lightgray", borderRadius:"5px",border:'none',backgroundColor:"darkgreen",height:"40px",width:'70px',color:"white"}}onClick={(e) => {
                        setTipPercent('10');
                        document.querySelector(".select").classList.remove("select");
                        e.target.classList.add("select");
                    }}>10%</button>
                    <button style={{marginLeft:"10px",backgroundColor:"lightgray", borderRadius:"5px",border:'none',backgroundColor:"darkgreen",height:"40px",width:'70px',color:"white"}} className="select" onClick={(e) => {
                        setTipPercent('15');
                        document.querySelector(".select").classList.remove("select");
                        e.target.classList.add("select");
                    }}>15%</button><br />
                    <div style={{padding:"20px"}}>
                    <button style={{marginLeft:"0px",backgroundColor:"lightgray", borderRadius:"5px",border:'none',backgroundColor:"darkgreen",height:"40px",width:'70px',color:"white"}} onClick={(e) => {
                        setTipPercent('25');
                        document.querySelector(".select").classList.remove("select");
                        e.target.classList.add("select");
                    }}>25%</button>
                    <button style={{marginLeft:"10px",backgroundColor:"lightgray", borderRadius:"5px",border:'none',backgroundColor:"darkgreen",height:"40px",width:'70px',color:"white"}} onClick={(e) => {
                        setTipPercent('50');
                        document.querySelector(".select").classList.remove("select");
                        e.target.classList.add("select");
                    }}>50%</button>
                    <input style={{marginLeft:"10px",backgroundColor:"lightgray", borderRadius:"5px",border:'none',height:"40px",width:'70px'}}
                        type='number'
                        value={tipPercent}
                        placeholder='Custom'
                        onChange={(e) => setTipPercent(e.target.value)}
                    />
                    </div>
                </ul>
            </div>
            <div className="row">
                <p style={{marginLeft:"50px"}}>Number of People</p>
                <input style={{marginLeft:"50px",backgroundColor:"lightgray", borderRadius:"5px",border:'none',height:"30px",width:'400px'}}
                    type='number'
                    placeholder=""
                    value={numberOfPerson}
                    onChange={(e) => setNumberOfPerson(e.target.value)}
                />
            </div>
        </div>
        </div>
           </div>
       
    );
}


