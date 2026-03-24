let studentName = [];
let studentAge = [];
let studentId = [];
for (let i = 0; i < 100;i++){
    let name = prompt("Nhập tên");
    studentName.push(name);
    let age = + prompt("Nhập tuổi");
    studentAge.push(age);
    let id = + prompt("Nhập id");
    studentId.push(id);
    let tiepTuc = prompt("Có nhập tiếp không ? yes/no");
    if (tiepTuc === "no"){
        break;
    }
}

for( let i = 0 ; i < studentName.length ; i++){
      console.log (studentName[i]);
}
for( let i = 0 ; i < studentAge.length ; i++){
      console.log (studentAge[i]);
}

let xoa = +prompt("xóa");

for( let i = 0 ; i < studentId.length ; i++){
      console.log (studentId[i]);
      if (studentId[i] === xoa){
        studentName.splice(i,1);
        studentAge.splice(i,1);
        studentId.splice(i,1);

        console.log("Đã xóa sinh viên có ID:" + xoa);
        i-- ;
      } else if (studentId[i] !== xoa){
        alert("ID không tồn tại ");
      }
}
console.log(studentName);
console.log(studentAge);
console.log(studentId);