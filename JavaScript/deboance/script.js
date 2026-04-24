// const fun = () => {
//     return function (...args) {
        
//         console.log("this is a function",...args);
//     }
// }


// const dummy = fun();


// let interval;

// document.getElementById('searchInput').onkeyup = (event) => {
//     clearTimeout(interval);
//     interval = setTimeout(() => {
//         dummy(event.target.value);
//     }, 300);
// };



// const deboance=(fun,delay)=>{
//     let timeout;
//     return function(...args){
//         clearTimeout(timeout);
//         timeout=setTimeout(()=>{
//             fun.apply(this,args)
//         },delay);
//     };
// }

// const decouging=deboance(apicall,300);
// console.log(decouging)
// function apicall(args){
//     console.log("api is calling",args);
// }

// document.getElementById('searchInput').onkeyup=(event)=>{
//     decouging(event.target.value);
// }





const arrays=[1,2,4,5,5,6,6];
const unique=[...new Set(arrays)]
const obj=[
    {
  "userTypeId": 1,
  "firstName": "Rithu",
  "lastName": "B",
  "employeeId": 1000,
  "email": "ajai@gmail.com",
  "mobileNumber": "9834346210",
  "alternateContact": "9183256789",
  "dateOfBirth": "2002-05-15",
  "employmentTypeId": 2,
  "businessUnitId": 2,
  "departmentId": 5,
  "roleId": 1
},
{
  "userTypeId": 1,
  "firstName": "Rithu",
  "lastName": "B",
  "employeeId": 1000,
  "email": "rithika@gmail.com",
  "mobileNumber": "9834346210",
  "alternateContact": "9183256789",
  "dateOfBirth": "2002-05-15",
  "employmentTypeId": 2,
  "businessUnitId": 2,
  "departmentId": 5,
  "roleId": 1
},
{
  "userTypeId": 1,
  "firstName": "Rithu",
  "lastName": "B",
  "employeeId": 1000,
  "email": "aan@gmail.com",
  "mobileNumber": "9834346210",
  "alternateContact": "9183256789",
  "dateOfBirth": "2002-05-15",
  "employmentTypeId": 2,
  "businessUnitId": 2,
  "departmentId": 5,
  "roleId": 1
}
,{
  "userTypeId": 1,
  "firstName": "Rithu",
  "lastName": "B",
  "employeeId": 1000,
  "email": "rithika@gmail.com",
  "mobileNumber": "9834346210",
  "alternateContact": "9183256789",
  "dateOfBirth": "2002-05-15",
  "employmentTypeId": 2,
  "businessUnitId": 2,
  "departmentId": 6,
  "roleId": 1
}
]
// const reduce=arrays.reduce((storeData,currentValue,index,arr)=>{
//     if(arr.indexOf(currentValue)===index)
//     return currentValue;
// })

// console.log(unique);


// const obj3=obj.reduce((curr,data)=>{
//     const key=data?.departmentId
//     if(!curr[key]){
//         curr[key]=[];
//     }
//     curr[key].push(data);

//     return curr;
// },{})
// Object.keys(obj3).forEach(key=>{
//     obj3[key].sort((a,b)=>a.email.localeCompare(b.email))
// })

// console.log(obj3);


//1. double the numbers

const data=[1,2,3,4,5,];
const res=data.map(item=>
    item*3
)

const res2=data.reduce((curr,data)=>{
    curr.push(data*2);

    return curr;
},[])


const evenNumbers=res?.filter(item=>item%2==0)

const sumofEvenNumbers=evenNumbers.reduce((curr,data)=>curr+data);
console.log(res,res2,evenNumbers,sumofEvenNumbers);



const doubleOfEven=data.filter((item)=>{
    if(item%2==0) return item;
}).map((item)=>item*2);


console.log(doubleOfEven);




const users = [
  { name: "Venkat", age: 22 },
  { name: "Ravi", age: 19 },
  { name: "Sita", age: 17 },
  { name: "Arjun", age: 15 },
  { name: "Kiran", age: 25 }
];

const result=users.filter((item)=>item.age>=18).map((item)=>item.name)

console.log(result);


const flatDat=[[1,2,3],[4,5]]

console.log(flatDat.flatMap((item)=>item))


const data33=["a","b","a"];



const dataOfCoun = data33.reduce((acc, item) => {
    acc[item]=(acc[item]||0)+1

    return acc;
}, {});

console.log(dataOfCoun);



const usersOfDept = [
  { id: 1, name: "Venkat", department: "IT" },
  { id: 2, name: "Ravi", department: "HR" },
  { id: 3, name: "Sita", department: "IT" },
  { id: 4, name: "John", department: "Finance" }
];

const departmentData=usersOfDept.reduce((curr,data)=>{
    let key=data.department;
    if(!curr[key]){
      curr[key]=[];
    }

    curr[key].push(data);

    return curr;
},{})

console.log(departmentData);



const usersOf = [
  { id: 1, name: "Venkat", email: "venkat@gmail.com", age: 22, department: "IT", salary: 45000, isActive: true },
  { id: 2, name: "Ravi", email: "ravi@gmail.com", age: 28, department: "HR", salary: 40000, isActive: false },
  { id: 3, name: "Sita", email: "sita@gmail.com", age: 25, department: "IT", salary: 60000, isActive: true },
  { id: 4, name: "Anil", email: "anil@gmail.com", age: 30, department: "Finance", salary: 75000, isActive: true },
  { id: 5, name: "Kiran", email: "kiran@gmail.com", age: 27, department: "HR", salary: 50000, isActive: false },
  { id: 6, name: "Priya", email: "priya@gmail.com", age: 24, department: "IT", salary: 55000, isActive: true },
  { id: 7, name: "Rahul", email: "rahul@gmail.com", age: 29, department: "Finance", salary: 80000, isActive: true },
  { id: 8, name: "Meena", email: "meena@gmail.com", age: 26, department: "HR", salary: 42000, isActive: true },
  { id: 9, name: "Arjun", email: "arjun@gmail.com", age: 31, department: "IT", salary: 90000, isActive: false },
  { id: 10, name: "Sneha", email: "sneha@gmail.com", age: 23, department: "Finance", salary: 48000, isActive: true }
];
const maxSalary=usersOf.sort((a,b)=>b.salary- (a.salary));
console.log(maxSalary,'max-salary');
const resultDataOfFilters=usersOf.filter((item)=>{
  return item.isActive;
}).sort((a,b)=>a.name.localeCompare(b.name))
.reduce((curr,item)=>{
  (curr[item.department]||=[]).push(item);
  return curr;
},{})
console.log(resultDataOfFilters);


const usersSkills = [
  { id: 1, name: "Venkat", skills: ["JavaScript", "React", "Node.js"] },
  { id: 2, name: "Ravi", skills: ["Java", "Spring", "MySQL"] },
  { id: 3, name: "Sita", skills: ["React", "CSS", "HTML"] },
  { id: 4, name: "Anil", skills: ["Node.js", "MongoDB"] },
  { id: 5, name: "Priya", skills: ["JavaScript", "Angular"] }
];

const resultSkills=usersSkills.flatMap((item)=>item.skills);
console.log(resultSkills);

const userGroupBySkills=usersSkills.sort((a,b)=>a.name.localeCompare(b.name))
.reduce((curr,data)=>{
  (curr[data.name] ||= []).push(data?.skills)

  return curr;
},{})

console.log(userGroupBySkills);


console.log(usersOf.reduce((max,data)=>{
  return data?.salary > max.salary?data:max;
},usersOf[0]?.name))



const usersAndroles = [
  { id: 1, name: "Venkat", department: "IT", role: "Frontend", salary: 60000 },
  { id: 2, name: "Ravi", department: "IT", role: "Backend", salary: 70000 },
  { id: 3, name: "Sita", department: "HR", role: "Recruiter", salary: 50000 },
  { id: 4, name: "Anil", department: "IT", role: "Frontend", salary: 65000 },
  { id: 5, name: "Priya", department: "HR", role: "Manager", salary: 80000 },
  { id: 6, name: "Kiran", department: "Finance", role: "Analyst", salary: 55000 },
  { id: 7, name: "Meena", department: "Finance", role: "Manager", salary: 90000 }
];

const rolesAndDepartment=usersAndroles.reduce((curr,data)=>{
    let dept=data?.department;
    let role=data?.role;
    (curr[dept]||={});
    (curr[dept][role]||=[]).push(data);


    return curr;

},{})

console.log(rolesAndDepartment);



console.log(usersAndroles.reduce((curr,data)=>{
   curr[data.id]=data;
   return curr;
},{}))