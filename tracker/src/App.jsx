import React, { useState } from "react";

export default function AssignmentTracker() {

const [title,setTitle]=useState("");
const [subject,setSubject]=useState("");
const [dueDate,setDueDate]=useState("");
const [filter,setFilter]=useState("");
const [assignments,setAssignments]=useState([]);


const addAssignment=()=>{

if(!title || !subject || !dueDate){
alert("Please fill all fields");
return;
}

setAssignments([
...assignments,
{
id:Date.now(),
title,
subject,
dueDate,
status:"Pending"
}
]);

setTitle("");
setSubject("");
setDueDate("");

};


const updateStatus=(id,status)=>{

setAssignments(
assignments.map(a=>
a.id===id?
{...a,status}:a
)
);

};


const deleteAssignment=(id)=>{

setAssignments(
assignments.filter(a=>a.id!==id)
);

};


const filteredAssignments=assignments.filter(a=>
a.subject.toLowerCase()
.includes(filter.toLowerCase())
);



return(

<div style={mainStyle}>


<div style={sidebar}>

<h2>🎓 College Portal</h2>

<p>📊 Dashboard</p>
<p>➕ Add Assignment</p>
<p>📚 Subjects</p>
<p>📋 Assignment List</p>
<p>🔍 Filter</p>

</div>



<div style={content}>


<h1 style={header}>
📘 Assignment Tracker
</h1>



<div style={cards}>

<Card title="Total"
value={assignments.length}/>


<Card title="Submitted"
value={
assignments.filter(a=>a.status==="Submitted").length
}/>


<Card title="Pending"
value={
assignments.filter(a=>a.status==="Pending").length
}/>


<Card title="Late"
value={
assignments.filter(a=>a.status==="Late").length
}/>


</div>





<div style={box}>

<h2>Add Assignment</h2>


<div style={row}>


<input
style={input}
placeholder="Assignment Title"
value={title}
onChange={(e)=>setTitle(e.target.value)}
/>


<input
style={input}
placeholder="Subject"
value={subject}
onChange={(e)=>setSubject(e.target.value)}
/>


<input
style={input}
type="date"
value={dueDate}
onChange={(e)=>setDueDate(e.target.value)}
/>


</div>



<button
style={button}
onClick={addAssignment}
>

Add Assignment

</button>


</div>





<div style={box}>


<h2>Filter Subject</h2>


<input
style={fullInput}
placeholder="Search Subject"
value={filter}
onChange={(e)=>setFilter(e.target.value)}
/>


</div>





<h2 style={{color:"white"}}>
📋 Assignment Records
</h2>




{
filteredAssignments.map(a=>(


<div
style={record}
key={a.id}
>


<h3>{a.title}</h3>


<p>
<b>Subject:</b> {a.subject}
</p>


<p>
<b>Date:</b> {a.dueDate}
</p>


<p>
<b>Status:</b> {a.status}
</p>



<button
style={green}
onClick={()=>
updateStatus(a.id,"Submitted")
}
>
Submitted
</button>



<button
style={red}
onClick={()=>
updateStatus(a.id,"Late")
}
>
Late
</button>



<button
style={gray}
onClick={()=>
deleteAssignment(a.id)
}
>
Delete
</button>



</div>


))
}



</div>


</div>


);

}






function Card({title,value}){

return(

<div style={card}>

<h3>{title}</h3>

<h1>{value}</h1>

</div>

)

}




const mainStyle={

minHeight:"100vh",

display:"flex",

background:
"linear-gradient(135deg,#141e30,#243b55,#6a11cb)",

fontFamily:"Segoe UI"

};



const sidebar={

width:"230px",

background:"rgba(255,255,255,0.1)",

color:"white",

padding:"25px",

backdropFilter:"blur(10px)"

};



const content={

flex:1,

padding:"30px"

};



const header={

background:
"linear-gradient(90deg,#2563eb,#ec4899)",

color:"white",

padding:"20px",

borderRadius:"15px",

textAlign:"center",

fontSize:"30px",

whiteSpace:"nowrap",

marginBottom:"25px"

};




const cards={

display:"grid",

gridTemplateColumns:
"repeat(4,1fr)",

gap:"20px"

};



const card={

background:
"linear-gradient(135deg,#06b6d4,#2563eb)",

color:"white",

padding:"20px",

borderRadius:"15px",

textAlign:"center"

};



const box={

background:"white",

padding:"25px",

borderRadius:"15px",

marginTop:"25px"

};



const row={

display:"flex",

gap:"15px"

};



const input={

flex:1,

padding:"12px",

borderRadius:"10px",

border:"1px solid #aaa"

};



const fullInput={

width:"100%",

padding:"12px",

borderRadius:"10px"

};



const button={

marginTop:"15px",

padding:"12px 30px",

background:"#2563eb",

color:"white",

border:"none",

borderRadius:"10px"

};



const record={

background:"white",

padding:"20px",

borderRadius:"15px",

marginTop:"15px",

boxShadow:"0 5px 15px #0003"

};



const green={

background:"#16a34a",

color:"white",

padding:"10px 18px",

border:"none",

borderRadius:"8px",

marginRight:"10px"

};


const red={

background:"#dc2626",

color:"white",

padding:"10px 18px",

border:"none",

borderRadius:"8px",

marginRight:"10px"

};


const gray={

background:"#475569",

color:"white",

padding:"10px 18px",

border:"none",

borderRadius:"8px"

};