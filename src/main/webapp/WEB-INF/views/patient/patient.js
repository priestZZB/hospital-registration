// 全局变量
let currentPage = {
    registration: 1,
    office: 1,
    doctor: 1,
    workday: 1
};

// 当前选择的科室、医生和排班信息
let selectedOffice = null;
let selectedDoctor = null;
let selectedWorkday = null;
let orderNum=null;

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    
    // 初始化侧边栏菜单点击事件
    initSidebar();
    
    // 加载个人信息
    loadPatientProfile();
    
    // 初始化表单事件
    initForms();
    
    // 初始化挂号流程
    initRegistrationProcess();
});

// 初始化侧边栏
function initSidebar() {
    const menuItems = document.querySelectorAll('.sidebar-menu li');
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            const target = this.getAttribute('data-target');
            
            // 处理特殊菜单项
            if (target === 'logout') {
                handleLogout();
                return;
            }
            
            // 更新活动菜单项
            menuItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            
            // 显示对应的内容区域
            showContentSection(target);
            
            // 根据目标加载数据
            if (target === 'profile') {
                loadPatientProfile();
            } else if (target === 'registration') {
                // 显示第一步：选择科室
                showStep(1);
                loadOffices();
            }
        });
    });
}

// 显示指定的内容区域
function showContentSection(targetId) {
    // 隐藏所有内容区域
    const contentSections = document.querySelectorAll('.content-section');
    contentSections.forEach(section => {
        section.classList.remove('active');
    });
    
    // 显示目标内容区域
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
        targetSection.classList.add('active');
    }
}

// 处理退出登录
function handleLogout() {
    // 清除会话信息
    sessionStorage.removeItem('patientId');
    
    // 跳转到登录页面
    window.location.href = `${contextPath}/login`;
}

// 加载患者个人信息
function loadPatientProfile() {
    
    fetch(`${contextPath}/patient/profile`)
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                const patient = data.data.data[0];
                displayPatientProfile(patient);
                // 加载挂号记录
                loadRegistrationRecords(patient.registrationRecords);
            } else {
                console.error('获取患者信息失败:', data.message);
            }
        })
        .catch(error => {
            console.error('获取患者信息出错:', error);
        });
}

// 显示患者个人信息
function displayPatientProfile(patient) {
    document.getElementById('patient-account').textContent = patient.account || '';
    document.getElementById('patient-name').textContent = patient.name || '';
    document.getElementById('patient-gender').textContent = formatGender(patient.gender) || '';
    document.getElementById('patient-age').textContent = patient.age || '';
    document.getElementById('patient-phone').textContent = patient.phone || '';
    document.getElementById('patient-email').textContent = patient.email || '';
    document.getElementById('patient-create-time').textContent = patient.createTime || '';
    
    // 设置编辑表单的初始值
    document.getElementById('edit-patient-id').value = patient.id || '';
    document.getElementById('edit-patient-name').value = patient.name || '';
    document.getElementById('edit-patient-gender').value = formatGender(patient.gender) || '';
    document.getElementById('edit-patient-age').value = patient.age || '';
    document.getElementById('edit-patient-phone').value = patient.phone || '';
    document.getElementById('edit-patient-email').value = patient.email || '';
}

// 格式化性别显示
function formatGender(gender) {
    switch (gender) {
        case 0: return '男';
        case 1: return '女';
        default: return '';
    }
}

// 格式化状态显示
function formatState(state) {
    switch (state) {
        case 0: return '已取消';
        case 1: return '已成功';
        case 2: return '已完成';
        case 3: return '未支付';
        case 4: return '已退号';
        default: return '未知';
    }
}

// 初始化表单事件
function initForms() {
    // 编辑按钮点击事件
    document.getElementById('edit-profile-btn').addEventListener('click', function() {
        document.getElementById('edit-profile-form').style.display = 'block';
        this.style.display = 'none';
    });
    
    // 取消编辑按钮点击事件
    document.getElementById('cancel-edit-btn').addEventListener('click', function() {
        document.getElementById('edit-profile-form').style.display = 'none';
        document.getElementById('edit-profile-btn').style.display = 'block';
    });
    
    // 编辑表单提交事件
    document.getElementById('patient-edit-form').addEventListener('submit', function(e) {
        e.preventDefault();
        updatePatientProfile();
    });
}

// 更新患者个人信息
function updatePatientProfile() {
    const patientData = {
        id: document.getElementById('edit-patient-id').value,
        name: document.getElementById('edit-patient-name').value,
        gender: parseInt(document.getElementById('edit-patient-gender').value),
        age: parseInt(document.getElementById('edit-patient-age').value),
        phone: document.getElementById('edit-patient-phone').value,
        email: document.getElementById('edit-patient-email').value
    };
    
    fetch(`${contextPath}/patient/update`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(patientData)
    })
    .then(response => response.json())
    .then(data => {
        if (data.code === 200) {
            alert('患者信息更新成功');
            // 隐藏编辑表单
            document.getElementById('edit-profile-form').style.display = 'none';
            document.getElementById('edit-profile-btn').style.display = 'block';
            // 重新加载患者信息
            loadPatientProfile();
        } else {
            alert('更新失败: ' + data.message);
        }
    })
    .catch(error => {
        console.error('更新患者信息出错:', error);
        alert('更新患者信息时发生错误');
    });
}

// 加载挂号记录
function loadRegistrationRecords(records, page = 1) {
    const tbody=document.querySelector('#registration-table tbody')
    tbody.innerHTML = '';
    records.forEach(record => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${record.id || ''}</td>
            <td>${record.doctorName || ''}</td>
            <td>${record.officeName || ''}</td>
            <td>${record.roomName || ''}</td>
            <td>${record.startWorktime}~${record.endWorktime}</td>
            <td>${record.fee || ''}</td>
            <td>${formatState(record.state)}</td>
            <td>${record.serialNumber || ''}</td>
            <td>${record.createTime}</td>
           <td>
           <button class="choose-btn" onclick="recordDetail(${JSON.stringify(JSON.stringify(record)).replace(/"/g, '&quot;')})">详细</button>
           <button class="cancel-btn" onclick="cancelRecord(${record.id})"><i class="fas fa-times"></i>取消</button>
           </td>
        `;
        tbody.appendChild(row);
    });

}

function recordDetail(record){
    // 解析传递进来的记录字符串
    if (typeof record === 'string') {
        record = JSON.parse(record);
    }
    
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modal-body');
    const closeModalBtn = modal.querySelector('.close');
    
    modalBody.innerHTML=`
    <div>
        <h2>详细信息</h2>
        <form class="modal-form">
            <div class="form-group">
                <label for="record-doctorName">医生姓名:</label>
                <span id="record-doctorName">${record.doctorName || ''}</span>
            </div>
            <div class="form-group">
                <label for="record-officeName">科室姓名:</label>
                <span id="record-officeName">${record.officeName || ''}</span>
            </div>
            <div class="form-group">
                <label for="record-roomName">诊室姓名:</label>
                <span id="record-roomName">${record.roomName || ''}</span>
            </div>
            <div class="form-group">
                <label for="record-fee">挂号费用:</label>
                <span id="record-fee">${record.fee || ''}</span>
            </div>
            <div class="form-group">
                <label for="record-createTime">挂号时间:</label>
                <span id="record-createTime">${record.createTime || ''}</span>
            </div>
        </form>
    </div>
    `;
    
    // 添加关闭按钮事件监听器
    if (closeModalBtn) {
        closeModalBtn.onclick = function() {
            modal.style.display = 'none';
        }
    }
    
    // 添加点击遮罩层关闭事件
    modal.onclick = function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    }
    
    modal.style.display = 'block';
}

function cancelRecord(recordId){
    fetch(`${contextPath}/patient/cancel/${recordId}`,{
        method:'DELETE',
        headers:{
            'Content-Type':'application/json'
        }
    }).then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                alert('挂号记录删除成功');
                // 隐藏编辑表单
                document.getElementById('edit-profile-form').style.display = 'none';
                document.getElementById('edit-profile-btn').style.display = 'block';
                // 重新加载患者信息
                loadPatientProfile();
            } else {
                alert('删除失败: ' + data.message);
            }
        })
        .catch(error => {
            console.error('删除挂号记录出错:', error);
            alert('删除挂号记录时发生错误');
        });
}

// 初始化挂号流程
function initRegistrationProcess() {
    // 支付按钮点击事件
    document.getElementById('pay-button').addEventListener('click', function() {
        simulatePayment();
    });
}

// 显示指定步骤
function showStep(stepNumber) {
    const steps = document.querySelectorAll('.step');
    steps.forEach(step => {
        step.classList.remove('active');
    });
    
    const targetStep = document.querySelector(`.step-${stepNumber}`);
    if (targetStep) {
        targetStep.classList.add('active');
    }
}

// 加载科室列表
function loadOffices(page = 1) {
    currentPage.office = page;
    
    const officeName = document.getElementById('office-search').value;
    
    let url = `${contextPath}/patient/offices?page=${page}&size=10`;
    if (officeName) {
        url += `&officeName=${encodeURIComponent(officeName)}`;
    }
    
    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                displayOffices(data.data.data);
                renderPagination('office-pagination', data.data.page, data.data.total, loadOffices);
            } else {
                console.error('获取科室信息失败:', data.message);
            }
        })
        .catch(error => {
            console.error('获取科室信息出错:', error);
        });
}

// 显示科室列表
function displayOffices(offices) {
    const tbody = document.querySelector('#office-table tbody');
    tbody.innerHTML = '';
    
    if (!offices || offices.length === 0) {
        const tr = document.createElement('tr');
        const td = document.createElement('td');
        td.colSpan = 4;
        td.textContent = '暂无科室信息';
        td.style.textAlign = 'center';
        tr.appendChild(td);
        tbody.appendChild(tr);
        return;
    }
    
    offices.forEach(office => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${office.id || ''}</td>
            <td>${office.officeName || ''}</td>
            <td>${office.description || ''}</td>
            <td>
                <button class="choose-btn" onclick="selectOffice(${office.id}, '${office.officeName}')">选择</button>
               
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// 查询科室
function searchOffices() {
    loadOffices(1);
}

// 选择科室
function selectOffice(officeId, officeName) {
    selectedOffice = {
        id: officeId,
        name: officeName
    };
    // 显示第二步：选择医生
    showStep(2);
    loadDoctors(officeId);
}

// 加载医生列表
function loadDoctors(officeId, page = 1) {
    currentPage.doctor = page;
    
    const name = document.getElementById('doctor-name-search').value;
    const gender = document.getElementById('doctor-gender-search').value;
    const career = document.getElementById('doctor-career-search').value;
    
    let url = `${contextPath}/patient/doctors?officeId=${officeId}&page=${page}&size=10`;
    if (name) {
        url += `&name=${encodeURIComponent(name)}`;
    }
    if (gender) {
        url += `&gender=${parseInt(gender)}`;
    }
    if (career) {
        url += `&career=${parseInt(career)}`;
    }
    
    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                displayDoctors(data.data.data);
                renderPagination('doctor-pagination', data.data.page, data.data.total, loadDoctors);
            } else {
                console.error('获取医生信息失败:', data.message);
            }
        })
        .catch(error => {
            console.error('获取医生信息出错:', error);
        });
}

// 显示医生列表
function displayDoctors(doctors) {
    const tbody = document.querySelector('#doctor-table tbody');
    tbody.innerHTML = '';
    
    if (!doctors || doctors.length === 0) {
        const tr = document.createElement('tr');
        const td = document.createElement('td');
        td.colSpan = 7;
        td.textContent = '暂无医生信息';
        td.style.textAlign = 'center';
        tr.appendChild(td);
        tbody.appendChild(tr);
        return;
    }
    
    doctors.forEach(doctor => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${doctor.id || ''}</td>
            <td><img src="${doctor.magic}" alt="医生照片" class="doctor-photo" style="width:80px; height:80px; object-fit:cover; object-position:top; border-radius:50%;"></td>
            <td>${doctor.name || ''}</td>
            <td>${formatGender(doctor.gender) || ''}</td>
            <td>${doctor.age || ''}</td>
            <td>${doctor.roomName || ''}</td>
            <td>${formatCareer(doctor.career) || ''}</td>
            <td>
                <button class ='choose-btn' onclick="selectDoctor(${doctor.id}, '${doctor.name}', ${doctor.career})">选择</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// 格式化职称显示
function formatCareer(career) {
    switch (career) {
        case 1: return '医师';
        case 2: return '主治医师';
        case 3: return '副主任医师';
        case 4: return '主任医师';
        default: return '';
    }
}

// 查询医生
function searchDoctors() {
    if (selectedOffice) {
        loadDoctors(selectedOffice.id, 1);
    }
}

// 返回科室选择
function backToOffices() {
    showStep(1);
    loadOffices(1);
}

// 选择医生
function selectDoctor(doctorId, doctorName, career) {
    selectedDoctor = {
        id: doctorId,
        name: doctorName,
        career: career
    };
    
    // 显示第三步：选择排班时间
    showStep(3);
    loadWorkdays(doctorId);
}

// 加载排班信息
function loadWorkdays(doctorId, page = 1) {
    currentPage.workday = page;
    
    const beginTime = document.getElementById('workday-begin-time').value;
    const endTime = document.getElementById('workday-end-time').value;
    
    let url = `${contextPath}/patient/doctors/workdays?doctorId=${doctorId}&page=${page}&size=10`;
    if (beginTime) {
        url += `&begin=${encodeURIComponent(beginTime)}`;
    }
    if (endTime) {
        url += `&end=${encodeURIComponent(endTime)}`;
    }
    
    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                displayWorkdays(data.data.data);
                renderPagination('workday-pagination', data.data.page, data.data.total, loadWorkdays);
            } else {
                console.error('获取排班信息失败:', data.message);
            }
        })
        .catch(error => {
            console.error('获取排班信息出错:', error);
        });
}

// 显示排班信息
function displayWorkdays(workdays) {
    const tbody = document.querySelector('#workday-table tbody');
    tbody.innerHTML = '';
    
    if (!workdays || workdays.length === 0) {
        const tr = document.createElement('tr');
        const td = document.createElement('td');
        td.colSpan = 6;
        td.textContent = '暂无排班信息';
        td.style.textAlign = 'center';
        tr.appendChild(td);
        tbody.appendChild(tr);
        return;
    }
    
    workdays.forEach(workday => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${workday.id || ''}</td>
            <td>${workday.startWorktime || ''}</td>
            <td>${workday.endWorktime || ''}</td>
            <td>${workday.patientNum || 0}</td>
            <td>${workday.fee || ''}</td>
            <td>
                <button class="choose-btn" onclick="selectWorkday(${workday.id}, '${workday.startWorktime}', '${workday.endWorktime}', '${workday.fee}','${workday.patientNum}')">选择</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// 查询排班
function searchWorkdays() {
    if (selectedDoctor) {
        loadWorkdays(selectedDoctor.id, 1);
    }
}

// 返回医生选择
function backToDoctors() {
    showStep(2);
    loadDoctors(selectedOffice.id)
}

// 选择排班
function selectWorkday(workdayId, beginTime, endTime, cost, patientNum) {
    selectedWorkday = {
        id: workdayId,
        beginTime: beginTime,
        endTime: endTime,
        cost: cost,
        patientNum: patientNum
    };
    
    // 显示第四步：支付
    showStep(4);
    registerAppointment();
    // 填充支付信息
    document.getElementById('payment-doctor-name').textContent = selectedDoctor.name;
    document.getElementById('payment-office-name').textContent = selectedOffice.name;
    document.getElementById('payment-workday-time').textContent = `${beginTime} - ${endTime}`;
    document.getElementById('payment-cost').textContent = cost;
}

// 返回排班选择
function backToWorkdays() {
    showStep(3);
    loadWorkdays(selectedDoctor.id);
}

// 模拟支付
function simulatePayment() {
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modal-body');

    modalBody.innerHTML = `
        <div class="payment-modal">
            <div class="payment-header">
                <h3>微信支付</h3>
                <span class="close-btn" onclick="closePaymentModal()">&times;</span>
            </div>
            <div class="payment-content">
                <div class="qr-code-container">
                    <div id="qrcode"></div>
                    <p>请使用微信扫描二维码完成支付</p>
                </div>
                <div class="order-info">
                    <p>订单号: ${orderNum}</p>
                    <p>金额: <span id="payment-amount">${selectedWorkday.cost}</span>元</p>
                </div>
                <div class="payment-actions">
                    <button class="btn-primary" onclick="confirmPayment()">确认支付</button>
                    <button class="btn-secondary" onclick="closePaymentModal()">取消支付</button>
                </div>
            </div>
        </div>
    `;

    modal.style.display = 'block';
    // 生成二维码
    generateQRCode(orderNum);
}

// 生成二维码
function generateQRCode(text) {
    // 清空之前的二维码
    const qrCodeContainer = document.getElementById('qrcode');
    qrCodeContainer.innerHTML = '';
    
    // 创建二维码
    const qrCode = document.createElement('img');
    qrCode.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(orderNum)}`;
    qrCode.alt = '微信支付二维码';
    qrCode.style.width = '200px';
    qrCode.style.height = '200px';
    
    qrCodeContainer.appendChild(qrCode);
}

// 关闭支付模态框
function closePaymentModal() {
    const modal = document.getElementById('modal');
    modal.style.display = 'none';
}

// 确认支付
function confirmPayment() {
    // 发送支付请求到后端
    fetch(`${contextPath}/patient/pay`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            success: true
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.code === 200) {
            alert('支付成功！');
            closePaymentModal();
            // 返回个人信息页面
            document.querySelector('.sidebar-menu li[data-target="profile"]').click();
        } else {
            alert('支付失败: ' + data.message);
        }
    })
    .catch(error => {
        console.error('支付出错:', error);
        alert('支付时发生错误');
    });
}

// 预约挂号
function registerAppointment() {

    const record={
        doctorId: parseInt(selectedDoctor.id),
        workdayId: parseInt(selectedWorkday.id),
        serialNumber: 300-selectedWorkday.patientNum
    }

    fetch(`${contextPath}/patient/appointment`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(record)
    })
    .then(response => response.json())
    .then(data => {
        if (data.code === 200) {
            orderNum=data.data;
            alert('挂号成功！');
        } else {
            alert('挂号失败: ' + data.message);
        }
    })
    .catch(error => {
        console.error('挂号出错:', error);
        alert('挂号时发生错误');
    });
}

// 渲染分页控件
function renderPagination(containerId, currentPage, totalPage, callback) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    if (totalPage <= 1) {
        return;
    }
    
    // 上一页按钮
    if (currentPage > 1) {
        const prevBtn = document.createElement('button');
        prevBtn.textContent = '上一页';
        prevBtn.addEventListener('click', () => callback(currentPage - 1));
        container.appendChild(prevBtn);
    }
    
    // 页码按钮
    const startPage = Math.max(1, currentPage - 2);
    const endPage = Math.min(totalPage, currentPage + 2);
    
    for (let i = startPage; i <= endPage; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.textContent = i;
        if (i === currentPage) {
            pageBtn.classList.add('active');
        }
        pageBtn.addEventListener('click', () => callback(i));
        container.appendChild(pageBtn);
    }
    
    // 下一页按钮
    if (currentPage < totalPage) {
        const nextBtn = document.createElement('button');
        nextBtn.textContent = '下一页';
        nextBtn.addEventListener('click', () => callback(currentPage + 1));
        container.appendChild(nextBtn);
    }
}