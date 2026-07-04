let data = JSON.parse(localStorage.getItem("thuChi")) || [];

let chart;



function add(){


let type = document.getElementById("type").value;


let money = Number(document.getElementById("money").value);


let note = document.getElementById("note").value;


let category = document.getElementById("category").value;



data.push({

type:type,

money:money,

note:note,

category:category

});



localStorage.setItem(

"thuChi",

JSON.stringify(data)

);



show();


}



function del(index){


data.splice(index,1);


localStorage.setItem(

"thuChi",

JSON.stringify(data)

);



show();


}





function show(){


let list=document.getElementById("list");


list.innerHTML="";



let balance=0;

let thu=0;

let chi=0;



data.forEach((item,index)=>{


if(item.type=="thu"){

balance+=item.money;

thu+=item.money;

}

else{

balance-=item.money;

chi+=item.money;

}



list.innerHTML += `


<tr>


<td>${item.type}</td>


<td>${item.money} VNĐ</td>


<td>${item.note}</td>


<td>

<button onclick="del(${index})">

Xóa

</button>


</td>


</tr>


`;



});



document.getElementById("balance").innerHTML =

balance+" VNĐ";



drawChart(thu,chi);



}




function drawChart(thu,chi){



if(chart){

chart.destroy();

}



chart = new Chart(

document.getElementById("chart"),

{


type:"pie",


data:{


labels:[

"Thu nhập",

"Chi tiêu"

],


datasets:[{


data:[thu,chi]


}]


}


}


);



}




show();