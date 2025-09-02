
async function display_students() {
    let response = await fetch('https://studentapi-m7a7.onrender.com/student/all')
    let data = await response.json()
    console.log(data)

    let newData =data.students;
    let list = document.querySelector('.studentList')
    list.innerHTML = ""

    newData.forEach(element => {
        let li = document.createElement("li");
        li.textContent = `Address: ${element.address} , Batch: ${element.batch} , CGPA: ${element.cgpa} , College: ${element.college} , Phone no.: ${element.phone} , SAP ID: ${element.sapid} , Name: ${element.studentName} , Year: ${element.year}`;
        list.appendChild(li)
  })
}
display_students();

let addFormbtn = document.getElementById('addForm')
let upFormbtn = document.getElementById('upForm')
let delFormbtn = document.getElementById('delForm')

if(addFormbtn){
    addFormbtn.addEventListener('click',() => {
        document.querySelector(".addform").style.display = "block"
        document.querySelector(".upform").style.display = "none"
        document.querySelector(".delform").style.display = "none"
    })
}
if(upFormbtn){
    upFormbtn.addEventListener('click',() => {
        document.querySelector(".upform").style.display = "block"
        document.querySelector(".addform").style.display = "none"
        document.querySelector(".delform").style.display = "none"
    })
}
if(delFormbtn){
    delFormbtn.addEventListener('click',() => {
        document.querySelector(".delform").style.display = "block"
        document.querySelector(".upform").style.display = "none"
        document.querySelector(".addform").style.display = "none"
    })
}

document.getElementById('addSubmit').addEventListener('click',async (e)=>{
    e.preventDefault()

    let address = document.getElementById('address').value
    let batch = document.getElementById('batch').value
    let college = document.getElementById('college').value
    let cgpa = document.getElementById('cgpa').value
    let ph = document.getElementById('ph').value
    let sap = document.getElementById('sap_add').value
    let name = document.getElementById('name').value
    let year = document.getElementById('year').value

    let res = await fetch('https://studentapi-m7a7.onrender.com/student/add',{
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
        address: address,
        batch: batch,
        cgpa: cgpa,
        college: college,
        phone: ph,
        sapid: sap,
        studentName: name,
        year: year,
    })
    })

        let newStud = await res.json()
        console.log(newStud)
        await display_students()

})

document.getElementById('upSubmit').addEventListener('click',async (e)=>{
    e.preventDefault()

    let val = document.getElementById('upVal').value
    let upid = document.getElementById('upid').value
    let updatedValue = document.getElementById('update-value').value
    let uid = null

    let r = await fetch('https://studentapi-m7a7.onrender.com/student/all')
    let d = await r.json()

    let upArr = d.students

    upArr.forEach(ele =>{
        if(ele.sapid === upid){
            uid = ele._id
        }
    })

    let obj = {}
    obj[val] = updatedValue

    let res = await fetch(`https://studentapi-m7a7.onrender.com/student/update/${uid}`,{
        method: 'PUT',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(obj)
    })

    let updatedData = await res.json()
    console.log(updatedData)
    await display_students()                                    //if you dont call this then you wont be able to see the updated list on dispaly and you can only view it in console

})

document.getElementById('delSubmit').addEventListener('click',async (e) => {
    e.preventDefault()

    let delid = document.getElementById('delid').value

    let did = null

    let r1 = await fetch('https://studentapi-m7a7.onrender.com/student/all')
    let d1 = await r1.json()

    let delArr = d1.students

    delArr.forEach(el =>{
        if(el.sapid === delid){
            did = el._id
        }
    })

    let res = await fetch(`https://studentapi-m7a7.onrender.com/student/delete/${did}`,{
        method: 'DELETE',
        headers: { "Content-Type": "application/json" },
    })
    let deletedData = await res.json()
    console.log(deletedData.message)
    console.log(deletedData)
    await display_students()
})

document.getElementById('searchSubmit').addEventListener('click',async (e) =>{
    e.preventDefault()

    let searchid = document.getElementById('searchid').value

    let scid = null

    let r2 = await fetch('https://studentapi-m7a7.onrender.com/student/all')
    let d2 = await r2.json()
    let searchArr = d2.students

    let newList = document.querySelector('.display_studentList')
    newList.innerHTML = ""

    searchArr.forEach(ele =>{
        if(ele.studentName === searchid){
            let li = document.createElement("li");
            li.textContent = `Address: ${ele.address} , Batch: ${ele.batch} , CGPA: ${ele.cgpa} , College: ${ele.college} , Phone no.: ${ele.phone} , SAP ID: ${ele.sapid} , Name: ${ele.studentName} , Year: ${ele.year}`;
            newList.appendChild(li)
        }
    })

})
