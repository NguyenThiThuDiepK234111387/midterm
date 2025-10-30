function loadPage(url) {
    document.getElementById('content-frame').src = url;
}

// Hiển thị và cập nhật thông tin footer mỗi giây
function displayFooterInfo() {
    const studentName = "Nguyễn Thị Thu Diệp"; // Thay bằng tên của bạn
    
    function updateDateTime() {
        const currentDate = new Date();
        
        // Định dạng ngày giờ đầy đủ bằng tiếng Anh
        const options = { 
            weekday: 'long',
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            timeZone: 'Asia/Ho_Chi_Minh'
        };
        const formattedDateTime = currentDate.toLocaleDateString('en-US', options);
        
        // Hiển thị thông tin (căn trái)
        document.getElementById('footerInfo').textContent = 
            `Designed by ${studentName}, today is ${formattedDateTime}`;
    }
    
    // Cập nhật ngay lập tức
    updateDateTime();
    
    // Cập nhật mỗi giây (1000ms)
    setInterval(updateDateTime, 1000);
}

// Gọi hàm khi trang load
document.addEventListener('DOMContentLoaded', displayFooterInfo);