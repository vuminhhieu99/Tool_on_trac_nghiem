// Dữ liệu câu hỏi
const questions = [
    {
        question: "RAM là viết tắt của cụm từ nào?",
        options: ["Random Access Memory", "Read and Modify", "Read Access Memory", "Recent Access Memory"],
        correctAnswer: 0
    },
    {
        question: "Trong máy tính, RAM có nghĩa là gì?",
        options: ["Là bộ nhớ truy xuất ngẫu nhiên", "Là bộ nhớ chỉ đọc", "Là bộ nhớ chỉ xử lý thông tin", "Là bộ nhớ chỉ ghi"],
        correctAnswer: 0
    },
    {
        question: "Dữ liệu trong thiết bị nhớ nào sẽ mất khi mất điện?",
        options: ["Đĩa cứng", "Đĩa mềm", "RAM", "ROM"],
        correctAnswer: 2
    },
    {
        question: "Khi kết nối thành một mạng máy tính cục bộ và các thiết bị, thiết bị nào sau đây có thể được chia sẻ để sử dụng chung?",
        options: ["Máy in", "Micro", "Webcam", "Đĩa mềm"],
        correctAnswer: 0
    },
    {
        question: "Số các số nhị phân có được từ 1 byte là bao nhiêu?",
        options: ["128", "512", "127", "256"],
        correctAnswer: 3
    },
    {
        question: "Các đơn vị đo lường khả năng lưu trữ thông tin là?",
        options: ["Bit, Byte, KG, MB, GB", "Boolean, Byte, MB", "Đĩa cứng, ô nhớ", "Byte, Kbyte, MB, GB"],
        correctAnswer: 3
    },
    {
        question: "Số 10B thuộc hệ đếm?",
        options: ["Nhị phân", "Thập lục phân", "Bát phân", "Thập phân"],
        correctAnswer: 3
    },
    {
        question: "Thiết bị nào trong các thiết bị sau là thiết bị đầu ra?",
        options: ["Bàn phím", "Con chuột", "Máy in", "Máy Scan"],
        correctAnswer: 2
    },
    {
        question: "Phát biểu nào sau đây là sai?",
        options: [
            "Hệ nhị phân có 2 chữ số cơ bản là 0 và 1",
            "Hệ thập lục phân có 16 chữ số cơ bản là: 0,1,2,3,4,5,6,7,8,9,A,B,C,D,E,F",
            "Hệ thập phân có 10 chữ số cơ bản là: 0,1,2,3,4,5,6,7,8,9,10",
            "Hệ bát phân gồm có 0,1,2,3,4,5,6,7"
        ],
        correctAnswer: 2
    },
    {
        question: "Thành phần nào sau đây không thuộc bộ xử lý trung tâm của máy tính (CPU)?",
        options: [
            "Khối tính toán số học/logic (ALU - Arithmetic and Logic Unit)",
            "Khối điều khiển (CU - Control Unit)",
            "Bộ nhớ trong",
            "Thanh ghi"
        ],
        correctAnswer: 2
    },
    {
        question: "Đơn vị lưu trữ thông tin là?",
        options: ["Byte", "Bit", "Hz", "Ký tự"],
        correctAnswer: 0
    },
    {
        question: "Để ghi được đĩa CD, máy tính cần?",
        options: [
            "Có ổ đọc đĩa CD",
            "Không cần có ổ đĩa đọc/ghi CD",
            "Cần kết nối Internet",
            "Có cần có ổ đĩa đọc/ghi CD"
        ],
        correctAnswer: 3
    },
    {
        question: "Phương tiện nào sau đây lưu trữ bằng công nghệ quang học?",
        options: ["Removable Disk", "Đĩa cứng", "SD Card", "DVD-R"],
        correctAnswer: 3
    },
    {
        question: "Trong máy tính, phương án nào sau đây là sắp xếp tăng dần của dung lượng bộ nhớ?",
        options: ["B, MB, KB, GB", "MB, KB, B, GB", "GB, MB, KB, B", "B, KB, MB, GB"],
        correctAnswer: 3
    },
    {
        question: "Trong máy tính, thành phần nào sau đây có chức năng xử lý và tính toán?",
        options: ["RAM", "Đĩa cứng", "ROM", "CPU"],
        correctAnswer: 3
    },
    {
        question: "Để máy tính có thể làm việc được, hệ điều hành cần nạp vào?",
        options: ["RAM", "Đĩa cứng", "Bộ nhớ ngoài", "ROM"],
        correctAnswer: 0
    },
    {
        question: "Trong hệ thống máy tính, 1 KByte bằng bao nhiêu Byte?",
        options: ["1000 bytes", "1012 bytes", "1024 bytes", "1036 bytes"],
        correctAnswer: 2
    },
    {
        question: "DVD Combo có chức năng nào sau đây?",
        options: [
            "Đọc và ghi đĩa CD, DVD",
            "Đọc đĩa CD, DVD",
            "Đọc và ghi đĩa DVD",
            "Đọc CD, DVD và ghi đĩa CD"
        ],
        correctAnswer: 0
    },
    {
        question: "Tốc độ truyền dữ liệu tối đa trên lý thuyết của USB 3.0 là bao nhiêu?",
        options: ["1.5 Mbps", "12 Gbps", "300 Mbps", "480 Gbps"],
        correctAnswer: 1
    },
    {
        question: "Số nhị phân là những số nào?",
        options: [
            "Các số 1 và các ký tự 1",
            "Các số 0 và ký tự 0",
            "Các số 1 đến 9",
            "Các số 1 và 0"
        ],
        correctAnswer: 3
    },
    {
        question: "Tại sao RAM được coi là bộ nhớ dễ bay hơi?",
        options: [
            "Nội dung của nó không thể thay đổi",
            "Nó không ổn định",
            "Dung lượng của RAM không thể thay đổi được",
            "Nó biến mất khi máy tính tắt hoặc khởi động lại"
        ],
        correctAnswer: 3
    },
    {
        question: "Hệ điều hành là gì?",
        options: [
            "Là một phần mềm chạy trên máy tính, dùng để soạn thảo các loại văn bản",
            "Là một phần mềm chạy trên máy tính, dùng để điều hành, quản lý các thiết bị phần cứng",
            "Là một phần mềm chạy trên máy tính, dùng để in các loại văn bản",
            "Là một phần mềm chạy trên máy tính, dùng để tính toán số liệu"
        ],
        correctAnswer: 1
    },
    {
        question: "Lựa chọn nào sau đây là một phần mềm của Hệ điều hành Microsoft Windows?",
        options: ["EXCEL", "CMOS", "BIOS", "RAM"],
        correctAnswer: 0
    },
    {
        question: "Con người và máy tính giao tiếp thông qua?",
        options: ["Bàn phím và màn hình", "Hệ điều hành", "RAM", "Bàn phím và mouse (chuột)"],
        correctAnswer: 1
    },
    {
        question: "Trong các phần mềm sau, phần mềm nào là phần mềm ứng dụng?",
        options: ["Windows XP", "Linux", "Microsoft Word", "Unix"],
        correctAnswer: 2
    },
    {
        question: "Người ta dùng phần mềm nào để xem có bao nhiêu ứng dụng đang chạy trên máy cài đặt Hệ điều hành Microsoft Windows?",
        options: [
            "Windows Manager",
            "Task Manager",
            "Internet Manager",
            "Download Manager"
        ],
        correctAnswer: 1
    },
    {
        question: "Con số nào là tốc độ vòng quay của đĩa cứng?",
        options: ["8200", "7200", "6200", "5200"],
        correctAnswer: 1
    },
    {
        question: "Ý nghĩa của ký hiệu Hz là gì?",
        options: [
            "Tốc độ kết nối mạng",
            "Dung lượng tồn tại trên đĩa cứng",
            "Đơn vị chỉ tốc độ xung nhịp của máy tính",
            "Tốc độ quay của đĩa cứng"
        ],
        correctAnswer: 2
    },
    {
        question: "Giao thức nào được sử dụng cho trình duyệt web?",
        options: ["Ipx", "ftp", "www", "http"],
        correctAnswer: 3
    },
    {
        question: "Tốc độ truy cập mạng được xác định theo đơn vị nào?",
        options: ["MHz", "RAM", "Kbps", "GB"],
        correctAnswer: 2
    },
    {
        question: "Internet có nghĩa là gì?",
        options: [
            "Hệ thống tài liệu kết nối toàn cầu",
            "Hệ thống mạng máy tính diện rộng",
            "Hệ thống mạng máy tính quốc gia",
            "Hệ thống mạng máy tính toàn cầu"
        ],
        correctAnswer: 3
    },
    {
        question: "Đăng một tập tin (file) ảnh lên trên mạng xã hội (như Facebook) có nghĩa là gì?",
        options: ["Download", "Delete", "Upload", "Rename"],
        correctAnswer: 2
    },
    {
        question: "Ứng dụng nào dùng để duyệt web?",
        options: [
            "Internet Explorer",
            "Microsoft Excel",
            "Microsoft Word",
            "Windows Explorer"
        ],
        correctAnswer: 0
    },
    {
        question: "Trong một địa chỉ Email, ký tự nào là ký tự phải có?",
        options: ["Dấu bằng (=)", "Dấu chấm (.)", "Dấu chấm than (!)", "Ký tự @ thương mại"],
        correctAnswer: 3
    },
    {
        question: "Để thanh toán tiền qua mạng, người dùng sẽ sử dụng dịch vụ Internet nào?",
        options: ["e-banking", "e-government", "e-learning", "teleconference"],
        correctAnswer: 0
    },
    {
        question: "Chọn mức độ ánh sáng ở màn hình máy tính và môi trường xung quanh cân bằng là giúp cho điều gì?",
        options: ["Đỡ buồn ngủ", "Đỡ mỏi mắt", "Đỡ đau lưng", "Đỡ khát nước"],
        correctAnswer: 1
    },
    {
        question: "Điều gì sau đây không phải là nguy cơ ô nhiễm môi trường của pin máy tính phế thải?",
        options: [
            "Ô nhiễm chì",
            "Ô nhiễm thủy ngân",
            "Ô nhiễm kẽm",
            "Ô nhiễm phóng xạ"
        ],
        correctAnswer: 3
    },
    {
        question: "Khi lựa chọn máy tính ở chế độ tự động tắt màn hình sau 20 giây, màn hình máy tính tự động tắt khi?",
        options: [
            "Không dụng tới máy tính trong 20 giây",
            "Không sử dụng máy in trong 20 giây",
            "Không sử dụng Internet trong 20 giây",
            "Xuất ra máy in sau 20 giây"
        ],
        correctAnswer: 0
    },
    {
        question: "Để giúp bảo vệ dữ liệu với trường hợp ổ đĩa cứng trong máy tính bị hỏng, người ta nên làm điều gì?",
        options: [
            "Thường xuyên sao lưu dữ liệu",
            "Thường xuyên thay đổi mật khẩu máy tính",
            "Thường xuyên cảnh giác thư giả mạo",
            "Thường xuyên tắt máy tính khi rời nơi làm việc"
        ],
        correctAnswer: 0
    },
    {
        question: "Việc sử dụng tường lửa (firewall) giúp mạng máy tính của doanh nghiệp điều gì?",
        options: [
            "Ngăn chặn việc mất điện",
            "Ngăn chặn việc mất thời gian",
            "Ngăn chặn truy cập trái phép",
            "Chống trộm cắp máy tính"
        ],
        correctAnswer: 2
    }
];

// Khởi tạo biến
let currentAnswers = new Array(questions.length).fill(null);
let isSubmitted = false;

// Hàm tạo giao diện câu hỏi
function createQuiz() {
    const quizContainer = document.getElementById('quiz-container');
    quizContainer.innerHTML = '';

    questions.forEach((q, questionIndex) => {
        const questionDiv = document.createElement('div');
        questionDiv.className = 'question';
        
        const questionTitle = document.createElement('h3');
        questionTitle.textContent = q.question;
        questionDiv.appendChild(questionTitle);

        const optionsDiv = document.createElement('div');
        optionsDiv.className = 'options';

        q.options.forEach((option, optionIndex) => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'option';

            const radio = document.createElement('input');
            radio.type = 'radio';
            radio.name = `question${questionIndex}`;
            radio.value = optionIndex;
            radio.id = `q${questionIndex}o${optionIndex}`;
            radio.disabled = isSubmitted;
            radio.checked = currentAnswers[questionIndex] === optionIndex;

            const label = document.createElement('label');
            label.htmlFor = `q${questionIndex}o${optionIndex}`;
            label.textContent = option;

            optionDiv.appendChild(radio);
            optionDiv.appendChild(label);
            optionsDiv.appendChild(optionDiv);

            radio.addEventListener('change', () => {
                if (!isSubmitted) {
                    currentAnswers[questionIndex] = optionIndex;
                }
            });
        });

        questionDiv.appendChild(optionsDiv);
        quizContainer.appendChild(questionDiv);
    });
}

// Hàm kiểm tra kết quả
function checkAnswers() {
    let correctCount = 0;
    const questions = document.querySelectorAll('.question');

    questions.forEach((question, index) => {
        const options = question.querySelectorAll('.option');
        const userAnswer = currentAnswers[index];
        const correctAnswer = questions[index].correctAnswer;

        options.forEach((option, optionIndex) => {
            option.classList.remove('correct', 'incorrect');
            if (optionIndex === correctAnswer) {
                option.classList.add('correct');
            } else if (optionIndex === userAnswer && userAnswer !== correctAnswer) {
                option.classList.add('incorrect');
            }
        });

        if (userAnswer === correctAnswer) {
            correctCount++;
        }
    });

    const resultDiv = document.getElementById('result');
    resultDiv.textContent = `Số câu trả lời đúng: ${correctCount}/${questions.length}`;
}

// Xử lý sự kiện nút nộp bài
document.getElementById('submit-btn').addEventListener('click', () => {
    if (!isSubmitted) {
        isSubmitted = true;
        checkAnswers();
        createQuiz(); // Cập nhật lại giao diện để disable các radio button
    }
});

// Xử lý sự kiện nút làm lại
document.getElementById('reset-btn').addEventListener('click', () => {
    isSubmitted = false;
    currentAnswers = new Array(questions.length).fill(null);
    document.getElementById('result').textContent = '';
    createQuiz();
});

// Khởi tạo quiz khi trang được tải
createQuiz(); 