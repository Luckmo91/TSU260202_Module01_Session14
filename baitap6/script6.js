let id = [];
let bookName = [];
let authorName = [];
let year =[];

for (let i = 0; i< 20 ;i++){
     let idBook = +prompt("Nhập ID sách") ;
     id.push(idBook);
     let tenBook = prompt("Nhập tên sách ");
     bookName.push(tenBook);
     let tacGia = prompt("Nhập tên tác giả");
     authorName.push(tacGia);
     let namXuatban = +prompt("Năm xuất bản");
     year.push(namXuatban); 
     let a = prompt("Nhập tiếp hay không ? yes/no");
     if (a === "no"){
        break;
     }

}
console.log(id);
console.log(bookName);
console.log(authorName);
console.log(year);

let find = prompt("Nhập tên sách tìm kiếm");
let checkFound = false ;

for (let i = 0 ; i < bookName.length ; i++){
      if(find === bookName[i]){
         console.log("Sách tìm kiếm là " + bookName[i]);
         checkFound = true ;
         break;
      } 
}

  if (checkFound === false){
        alert("Không có sách thỏa yêu cầu ");
      }  
      
      
let xoa = +prompt("Nhập ID muốn xóa:");
let checkXoa = false; 

for (let i = 0; i < id.length; i++) {
    if (id[i] === xoa) {
        bookName.splice(i, 1);
        authorName.splice(i, 1);
        year.splice(i, 1);
        id.splice(i, 1); 
        console.log("Đã xóa sách có ID: " + xoa);
        checkXoa = true; 
        i--; 
    }
}

if (checkXoa === false) {
    alert("ID không tồn tại");
}

