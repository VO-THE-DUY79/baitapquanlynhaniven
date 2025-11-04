import { Nhanvien } from "./models/nhanvien.js";
import { Validation } from "./models/Validation.js";

// khởi tạo đối tượng từ lớp validation
const validation = new Validation();

/** MẢNG LƯU TRỮ DANH SÁCH NHÂN VIÊN **/
let nhanviens = [];

/** HÀM HIỂN THỊ DANH SÁCH SINH VIÊN RA TABLE **/
const renderNhanvien = () => {
    let content = ``;
    // duyệt mảng nhanviens:
    for (const nhanvien of nhanviens) {
        content += `
        <tr
        class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200"
        >
        <th
        scope="row"
        class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
        >
            ${nhanvien.taikhoan}
        </th>
        <td class="px-6 py-4">${nhanvien.hoten}</td>
        <td class="px-6 py-4">${nhanvien.email}</td>
        <td class="px-6 py-4">${nhanvien.matkhau}</td>
        <td class="px-6 py-4">${nhanvien.ngaylam}</td>
        <td class="px-6 py-4">${nhanvien.luongcoban}</td>
        <td class="px-6 py-4">${nhanvien.chucvu}</td>
        <td class="px-6 py-4">${nhanvien.giolam}</td>
        <td class="px-6 py-4">${nhanvien.tongLuong()}</td>
        <td class="px-6 py-4">${nhanvien.xepLoai()}</td>
        <td class="px-6 py-4">
        <button
        onclick="editNhanVien('${nhanvien.taikhoan}')"
        class="bg-blue-500 text-white px-3 py-1 rounded-lg mr-2"
        >
        sửa
        </button>
        <button
        class="bg-red-500 text-white px-3 py-1 rounded-lg mr-2"
        onclick="xoaNhanVien('${nhanvien.taikhoan}')"
        >
        xóa
        </button>
        </td>
        </tr>
        `;
    }
    // console.log("🚀 ~ renderNhanvien ~ content:", content);

    // dom tới tbody và gán nội dung
    document.getElementById("tbody").innerHTML = content;
};
/** GET DATA TỪ LOCALSTORAGE**/
const getDataFromLocalStorage = () => {
    const data = localStorage.getItem("nhanviens");
    // console.log("🚀 ~ getDataFromLocalStorage ~ data:", data);
    if (data) {
        const localNhanViens = JSON.parse(data);
        console.log("🚀 ~ getDataFromLocalStorage ~ nhanviens:", nhanviens);

        // mapping lại mảng nhân viên thành mảng đối tượng nhan viên
        const newLocalNhanViens = localNhanViens.map((std) => {
            // destructuring
            const {
                taikhoan,
                hoten,
                email,
                matkhau,
                ngaylam,
                luongcoban,
                chucvu,
                giolam,
                xeploai,
            } = std;

            // tạo instance từ lớp đối tượng nhân viên :
            return new Nhanvien(
                taikhoan,
                hoten,
                email,
                matkhau,
                ngaylam,
                luongcoban,
                chucvu,
                giolam,
                xeploai
            );
        });

        //=> gán mảng localnhanvien vào mảng nhân viên
        nhanviens = newLocalNhanViens;

        // hiển thị danh sách nhân viên ra table
        renderNhanvien();
    }
};
getDataFromLocalStorage();

/** HÀM LẤY DỮ LIỆU TỪ FORM**/
const getInfo = () => {
    // lấy tất cả thẻ input và select bên trong thẻ prom
    const elements = document.querySelectorAll("form input, form select");
    // console.log("🚀 ~ getInfo ~ elements:", elements);

    let nhanvien = {};

    // duyệt mảng elements
    for (let element of elements) {
        // console.log("🚀 ~ getInfo ~ element:", element);

        const { name, value } = element; //object destructuring
        nhanvien[name] = value;
    }
    console.log(nhanvien);

    // khởi tạo đối tượng nhanvien từ lớp đối tượng nhanvien
    const {
        taikhoan,
        hoten,
        email,
        matkhau,
        ngaylam,
        luongcoban,
        chucvu,
        giolam,
        xeploai,
    } = nhanvien;

    const newnhanvien = new Nhanvien(
        taikhoan,
        hoten,
        email,
        matkhau,
        ngaylam,
        luongcoban,
        chucvu,
        giolam,
        xeploai
    );
    // console.log("🚀 ~ getInfo ~ newnhanvien:", newnhanvien);

    return newnhanvien;
};

/**THỰC HIỆN XÓA SINH VIÊN**/
window.xoaNhanVien = (taikhoan) => {
    // console.log(taikhoan);

    nhanviens = nhanviens.filter((nv) => nv.taikhoan !== taikhoan);

    // cập nhập lại dữ liệu lưu vào localstorage:
    localStorage.setItem("nhanviens", JSON.stringify(nhanviens));

    // cập nhập lại mảng nhanviens:
    renderNhanvien();
};

/** CHỈNH SỬ NHÂN VIÊN **/
window.editNhanVien = (taikhoan) => {
    // console.log(taikhoan);
    // tìm kiếm nhân viên cần chỉnh sửa
    const nhanvien = nhanviens.find((std) => std.taikhoan === taikhoan);
    console.log("🚀 ~ nhanvien:", nhanvien);

    // đưa thông tin nhân viên cần chỉnh sửa lên form:
    const elements = document.querySelectorAll("form input,form select");
    elements.forEach((element) => {
        const { name } = element;
        element.value = nhanvien[name];
    });

    // thay đổi nút thêm thành cập nhập
    const btnSubmit = document.getElementById("btnSubmit");
    btnSubmit.innerHTML = "cập nhập";
    btnSubmit.setAttribute("data-type", "update"); //thêm thuốc tính data-nhanvien vào button
};

/** HANDLESUBMIT **/
window.handleSubmit = (event) => {
    event.preventDefault(); //chặn sự kiện reload trang của form

    //gọi hàm  lấy dữ liệu từ form: getInfo()
    const nhanvien = getInfo();
    console.log("🚀 ~ nhanvien:", nhanvien);

    let isValid = true;

    // tài khoản:
    isValid =
        validation.required(
            nhanvien.taikhoan,
            "taiKhoanError",
            "tài khoản không được bỏ trống"
        ) &&
        validation.minLength(
            nhanvien.taikhoan,
            4,
            "taiKhoanError",
            "phải có ít nhất 4 ký số"
        ) &&
        validation.maxLength(
            nhanvien.taikhoan,
            6,
            "taiKhoanError",
            "không được nhiều hơn 6 ký số"
        ) &&
        isValid;
    // họ tên:
    isValid =
        validation.required(
            nhanvien.hoten,
            "fullNameError",
            "họ tên không được bỏ trống"
        ) &&
        validation.regex(
            nhanvien.hoten,
            /^[\p{L}\s]+$/u,
            "fullNameError",
            "họ tên chỉ chứa chữ"
        ) &&
        isValid;
    // email
    isValid =
        validation.required(
            nhanvien.email,
            "emailError",
            "email không được bỏ trống"
        ) &&
        validation.regex(
            nhanvien.email,
            /^(?!\.)(?!.*\.\.)[A-Za-z0-9!#$%&'*+/=?^_`{|}~.-]{1,64}(?<!\.)@(?:(?!-)[A-Za-z0-9-]{1,63}(?<!-)\.)+[A-Za-z]{2,63}$/,
            "emailError",
            "email phải đúng định dạng"
        ) &&
        isValid;
    // mật khẩu
    isValid =
        validation.required(
            nhanvien.matkhau,
            "matKhauError",
            "mật khẩu không được bỏ trống"
        ) &&
        validation.regex(
            nhanvien.matkhau,
            /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?])[A-Za-z\d!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]{6,10}$/,
            "matKhauError",
            "mật khẩu chưa đạt yêu cầu"
        ) &&
        isValid;
    // ngày làm
    isValid =
        validation.required(
            nhanvien.ngaylam,
            "ngayLamError",
            "ngày làm không được bỏ trống"
        ) &&
        validation.regex(
            nhanvien.ngaylam,
            /^(0?[1-9]|1[0-2])\/(0?[1-9]|[12]\d|3[01])\/\d{4}$/,
            "ngayLamError",
            "ngày làm phải đúng định dạng"
        ) &&
        isValid;
    // lương cơ bản
    isValid =
        validation.required(
            nhanvien.luongcoban,
            "luongcobanError",
            "lương cơ bản không được bỏ trống"
        ) &&
        validation.minValue(
            nhanvien.luongcoban,
            1000000,
            "luongcobanError",
            "lương cơ bản không dưới 1000000"
        ) &&
        validation.maxValue(
            nhanvien.luongcoban,
            20000000,
            "luongcobanError",
            "lương cơ bản không trên 20000000"
        ) &&
        isValid;
    // giờ làm
    isValid =
        validation.required(
            nhanvien.giolam,
            "giolamError",
            "giờ làm không được bỏ trống"
        ) &&
        validation.minValue(
            nhanvien.giolam,
            80,
            "giolamError",
            "giờ làm không dưới 80"
        ) &&
        validation.maxValue(
            nhanvien.giolam,
            200,
            "giolamError",
            "giờ làm không trên 200 "
        ) &&
        isValid;

    // kiểm tra xem là thêm hay là cập nhập
    const btnSubmit = document.getElementById("btnSubmit");
    const type = btnSubmit.getAttribute("data-type"); //lấy giá trị thuộc tính data-type
    // check biến isvalid
    if (!isValid) return;

    if (type !== "update") {
        // thêm nhân viên vào mảng
        nhanviens.push(nhanvien);
        // lưu dữ liệu vào localStorage:
        localStorage.setItem("nhanviens", JSON.stringify(nhanviens));
        //  render lại table
        renderNhanvien();
    } else {
        // cập nhập nhân viên
        const index = nhanviens.findIndex(
            (std) => std.taikhoan === nhanvien.taikhoan
        );
        if (index !== -1) {
            // thay thế nhân viên cũ bằng nhân viên mới
            nhanviens[index] = nhanvien;
        }

        //     // reset button
        btnSubmit.innerHTML = "thêm";
        btnSubmit.removeAttribute("data-type"); //xóa thuộc tính data-type
        // }
        // reset form
        document.querySelector("form").reset();

        // lưu dữ liệu vào localStorage:
        localStorage.setItem("nhanviens", JSON.stringify(nhanviens));

        // hiển thị danh sách nhân viên ra table bằng  cách gọi hàm renderNhanvien()
        renderNhanvien();
    }
};
