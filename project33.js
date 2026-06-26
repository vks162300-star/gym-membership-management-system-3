const form=document.getElementById("memberForm");
const table=document.getElementById("memberTable");

let members=JSON.parse(localStorage.getItem("members"))||[];

displayMembers();

form.addEventListener("submit",function(e){

e.preventDefault();

const member={

id:Date.now(),

name:document.getElementById("name").value,

age:document.getElementById("age").value,

phone:document.getElementById("phone").value,

email:document.getElementById("email").value,

plan:document.getElementById("plan").value,

joiningDate:document.getElementById("joiningDate").value

};

members.push(member);

localStorage.setItem("members",JSON.stringify(members));

displayMembers();

form.reset();

});

function displayMembers(){

table.innerHTML="";

members.forEach(member=>{

table.innerHTML+=`

<tr>

<td>${member.name}</td>

<td>${member.age}</td>

<td>${member.phone}</td>

<td>${member.email}</td>

<td>${member.plan}</td>

<td>${member.joiningDate}</td>

<td>

<button class="deleteBtn" onclick="deleteMember(${member.id})">

Delete

</button>

</td>

</tr>

`;

});

}

function deleteMember(id){

members=members.filter(member=>member.id!==id);

localStorage.setItem("members",JSON.stringify(members));

displayMembers();

}