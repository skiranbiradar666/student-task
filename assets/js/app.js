
const cl = console.log;

const studentForm = document.getElementById('studentForm');
const fnameControl = document.getElementById('fname');
const lnamecontrol = document.getElementById('lname');
const emailControl = document.getElementById('email');
const contactControl = document.getElementById('contact');
const stdContainer = document.getElementById('stdContainer');
const addstdBtn = document.getElementById('addstdBtn');
const updatestdBtn = document.getElementById('updatestdBtn');






let stdArr = [
    {
        fname: 'Jhon', 
        lname: 'Doe', 
        email: 'jd@gmail.com', 
        contact: '9876543210', 
        stdId: '41fee801-7e1a-4741-bb0e-9f1e0826407d',
    },

    {
        fname: 'May', 
        lname: 'Doe', 
        email: 'md@gmail.com', 
        contact: '4567891230', 
        stdId: '40ff6dec-6dfd-4089-a605-d2188919c1f5',
    }
 
];

const uuid = () => {
  return String('xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx').replace(
    /[xy]/g,
    character => {
      const random = (Math.random() * 16) | 0
      const value = character === 'x' ? random : (random & 0x3) | 0x8
      return value.toString(16)
    }
  )
}


const createstdTrs = (arr) =>{
    let result = '';

    arr.forEach((std, i)=>{
        result += `
                    <tr id="${std.stdId}">
                            <td>${i + 1}</td>
                            <td>${std.fname} ${std.lname}</td>
                            <td>${std.email}</td>
                            <td>${std.contact}</td>
                            <td>
                            <i class="fa-solid fa-pen-to-square text-success" onclick="onstdEdit(this)"></i>
                            </td>
                            <td>
                            <i class="fa-solid fa-trash text-danger" onclick="onstdRemove(this)"></i>
                            </td>
                    </tr>    `

             

    })

    stdContainer.innerHTML = result;       

    
}

createstdTrs(stdArr);

let Edit_Id;
const onstdEdit = (ele) =>{
   Edit_Id = ele.closest('tr').id;
    cl(Edit_Id);

    let Edit_Obj = stdArr.find(std =>{
        return std.stdId === Edit_Id;
    })

    fnameControl.value = Edit_Obj.fname;
    lnamecontrol.value = Edit_Obj.lname;
    emailControl.value = Edit_Obj.email;
    contactControl.value = Edit_Obj.contact;
    addstdBtn.classList.add('d-none');
    updatestdBtn.classList.remove('d-none');

    cl(Edit_Obj);
}


const onstdRemove = (ele) =>{

    let getConfirm = confirm(`Are you sure want to REMOVE ?`);

    if(getConfirm){
    let Remove_Id = ele.closest('tr').id;
    cl(Remove_Id);

    let getIndex = stdArr.findIndex(std => std.stdId === Remove_Id);

    stdArr.splice(getIndex, 1);

    ele.closest('tr').remove();

    let allTrs = [...document.querySelectorAll('#stdContainer tr')];
    
    allTrs.forEach((tr, i) =>{
        cl(tr.firstElementChild);
        tr.firstElementChild.innerHTML = i + 1;
    })

    }
    // cl(`click!!!`);
    
}



const onStdAdd = (eve) =>{
    eve.preventDefault();

    let stdObj = {
        fname : fnameControl.value,
        lname : lnamecontrol.value,
        email : emailControl.value,
        contact : contactControl.value,
        stdId : uuid(),
    }

    cl(stdObj);

    studentForm.reset();

    stdArr.push(stdObj);

   //  createstdTrs(stdArr);

   let tr = document.createElement('tr');
   tr.id = stdObj.stdId;
   tr.innerHTML = `
                            <td>${stdArr.length}</td>
                            <td>${stdObj.fname} ${stdObj.lname}</td>
                            <td>${stdObj.email}</td>
                            <td>${stdObj.contact}</td>
                            <td>
                            <i class="fa-solid fa-pen-to-square text-success" onclick="onstdEdit(this)"></i>
                            </td>
                            <td>
                            <i class="fa-solid fa-trash text-danger" onclick="onstdRemove(this)"></i>
                            </td>
                            `
     
    stdContainer.append(tr);                        


}

const onupdateStd = () =>{
   // cl(`update!!!`);
cl(Edit_Id);

   let Updated_Id = Edit_Id;
   cl(Updated_Id);

   let Update_Obj = {
    fname : fnameControl.value,
    lname : lnamecontrol.value,
    email : emailControl.value,
    contact : contactControl.value,
    stdId : Updated_Id,
    
   }
   
   cl(Update_Obj);
   studentForm.reset();

   let getIndex = stdArr.findIndex(std => std.stdId === Updated_Id);

   stdArr[getIndex] = Update_Obj;
   
   let tr = document.getElementById(Updated_Id);
   cl(tr);

   let trChild = tr.children;
   cl(trChild);

   trChild[1].innerText = `${Update_Obj.fname} ${Update_Obj.lname}`;
   trChild[2].innerText = `${Update_Obj.email}`;
   trChild[3].innerText = `${Update_Obj.contact}`;

    addstdBtn.classList.remove('d-none');
    updatestdBtn.classList.add('d-none');
}

studentForm.addEventListener("submit", onStdAdd);

updatestdBtn.addEventListener("click", onupdateStd);

