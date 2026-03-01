let students = [
    { id: 1, name: "Nguyen Van An", age: 20, gpa: 8.5, status: "active" },
    { id: 2, name: "Tran Thi Bich", age: 17, gpa: 7.2, status: "active" },
    { id: 3, name: "Le Hoang Cuong", age: 22, gpa: 9.1, status: "inactive" },
    { id: 4, name: "Pham Thi Dung", age: 19, gpa: 6.8, status: "active" },
]
let index=students.length+1;
const showMenu =()=>{
    let choise=Number(prompt(`
1.Create Student
2.Read All Students
3.Filter Scholarship Candidates
4.Update Student Profile
5.Delete Record
6.Compliance Verification
7.Academic Statistics
8. Data Normalization
0. Exit
    `))
    return choise;
}
//1. Create Student
const createStudent=()=>{
    let id=+prompt("mời nhập id :");
    let name =+prompt("mời nhập tên :");
    let age=+prompt("mời nhập tuổi :");
    let gpa=+prompt("mời nhập gpa :");
    let status=+prompt("mời nhập status :");
    let newStudent = {
        id: index++,
        name: name,
        age : age,
        gpa: gpa,
        status: status
    }
    students.push(newStudent);
    console.log("check add",students);
    alert(`ID:${newStudent.id} Name:${newStudent.name} Age:${newStudent.age} GPA:${newStudent.gpa} Status:${newStudent.status}`);
}
//2. Read All Students
const readStudent=()=>{
    let newArr =students.map((newStudent)=>
        `ID:${newStudent.id} Name:${newStudent.name} Age:${newStudent.age} GPA:${newStudent.gpa} Status:${newStudent.status}`
    ).Join("\n");
    alert(`Kết quả\n${newArr}`);
}
// 3. Filter Scholarship Candidates (GPA >= 8.0 & Active)
const filterScholarship = () => {
    let candidates = students.filter(s => s.gpa >= 8.0 && s.status === "active");
    if (candidates.length === 0) return alert("Không có sinh viên nào đủ điều kiện học bổng.");
    let result = candidates.map(s => `${s.name} (GPA: ${s.gpa})`).join("\n");
    alert(`Danh sách nhận học bổng:\n${result}`);
}

// 4. Update Student Profile
const updateStudent = () => {
    let idUpdate = +prompt("Nhập ID sinh viên cần sửa:");
    let index = students.findIndex(s => s.id === idUpdate);
    if (index !== -1) {
        students[index].name = prompt("Nhập tên mới:", students[index].name);
        students[index].gpa = +prompt("Nhập GPA mới:", students[index].gpa);
        alert("Cập nhật thành công!");
    } else {
        alert("Không tìm thấy sinh viên!");
    }
}

// 5. Delete Record
const deleteStudent = () => {
    let idDel = +prompt("Nhập ID sinh viên cần xóa:");
    let initialLength = students.length;
    students = students.filter(s => s.id !== idDel);
    if (students.length < initialLength) {
        alert("Xóa thành công!");
    } else {
        alert("Không tìm thấy ID!");
    }
}

// 6. Compliance Verification
const checkCompliance = () => {
    let allAdults = students.every(s => s.age >= 18);
    if (allAdults) {
        alert("Tất cả sinh viên đều đủ 18 tuổi.");
    } else {
        let minors = students.filter(s => s.age < 18).map(s => s.name);
        alert(`Cảnh báo: Có sinh viên chưa đủ 18 tuổi: ${minors.join(", ")}`);
    }
}

// 7. Academic Statistics
const getStatistics = () => {
    if (students.length === 0) return alert("Không có dữ liệu.");
    let totalGpa = students.reduce((sum, s) => sum + s.gpa, 0);
    let avgGpa = (totalGpa / students.length).toFixed(2);
    alert(`Thống kê học thuật:\n- Tổng số: ${students.length} sinh viên\n- GPA trung bình: ${avgGpa}`);
}

// 8. Data Normalization (Viết hoa chữ cái đầu của tên)
const normalizeData = () => {
    students.forEach(s => {
        s.name = s.name.split(' ')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
            .join(' ');
    });
    alert("Dữ liệu tên đã được chuẩn hóa!");
}
const main=()=>{
let condition = true;
    while(condition){
        switch(showMenu){
            case 0:{
                alert("Goodbye! Thank you for using Student Management System.");
                condition=false;
                break;
            }
            case 1:{
                createStudent();
                break;
            }
            case 2 :{
                readStudent();
                break;
            }
            case 3: {
                filterScholarship(); 
                break;
            }
            case 4: {
                updateStudent(); 
                break;
            }
            case 5: {
                deleteStudent(); 
                break;
            }
            case 6: {
                checkCompliance(); 
                break;
            }
            case 7: {
                getStatistics(); 
                break;
            }
            case 8: {
                normalizeData(); 
                break;
            }
            default:
                alert("Lựa chọn không hợp lệ, vui lòng nhập lại (0-8).");
        }
    }
}