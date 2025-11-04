// KHAI BÁO LỚP ĐỐI TƯỢNG NHÂN VIÊN:DÙNG ĐỂ QUẢN LÝ THÔNG TIN CỦA NHÂN VIÊN
export class Nhanvien {
    constructor(
        taikhoan,
        hoten,
        email,
        matkhau,
        ngaylam,
        luongcoban,
        chucvu,
        giolam,
        xeploai
    ) {
        this.taikhoan = taikhoan;
        this.hoten = hoten;
        this.email = email;
        this.matkhau = matkhau;
        this.ngaylam = ngaylam;
        this.luongcoban = luongcoban;
        this.chucvu = chucvu;
        this.giolam = giolam;
        this.xeploai = xeploai;
    }

    // phương thức tính tổng lương:
    tongLuong() {
        switch (this.chucvu) {
            case "giám đốc":
                return this.luongcoban * 3;
            case "trưởng phòng":
                return this.luongcoban * 2;
            default:
                return this.luongcoban;
        }
    }

    // phương thức xếp loại nhân viên
    xepLoai() {
        if (Number(this.giolam) >= 192) {
            return "xuất sắc";
        } else if (Number(this.giolam) >= 176) {
            return "giỏi";
        } else if (Number(this.giolam) >= 160) {
            return "khá";
        } else {
            return "trung bình";
        }
    }
}
