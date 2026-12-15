const table_body=document.querySelector("#output");

function p1() {
	return new Promise((resolve,reject)=>{
		setTimeout(()=>{
			resolve({
                "name":"Promise 1",
                "time":new Date().getSeconds()
            })
		},1000)
	})
}

function p2() {
	return new Promise((resolve,reject)=>{
		setTimeout(()=>{
			resolve({
                "name":"Promise 2",
                "time":new Date().getSeconds()
            })
		},1500)
	})
}

function p3() {
	return new Promise((resolve,reject)=>{
		setTimeout(()=>{
			resolve({
                "name":"Promise 3",
                "time":new Date().getSeconds()
            })
		},3000)
	})
}


function Promises(currtime) {
	Promise.all([p1(),p2(),p3()]).then((data)=>{
		console.log(data);
		table_body.innerHTML="";
		data.forEach((ele)=>{
			const newRow=document.createElement("tr");
            const d1=document.createElement("td");
            d1.textContent=ele.name;
            const d2=document.createElement("td");
            d2.textContent=parseFloat(ele.time-currtime).toFixed(3);
            newRow.append(d1,d2);
            table_body.appendChild(newRow);
		})
        const newRow=document.createElement("tr");
        const d1=document.createElement("td");
        d1.textContent="Total";
        const d2=document.createElement("td");
        d2.textContent=new Date().getSeconds()-currtime;
        newRow.append(d1,d2);
        table_body.appendChild(newRow)        

	})
	
}


function Start() {
	const newRow=document.createElement("tr");
	const td=document.createElement("td");
	td.textContent="Loading...";
	td.colSpan=2;
    newRow.append(td);
    table_body.appendChild(newRow);

    const currTime=new Date().getSeconds();
	Promises(currTime);
}


Start();