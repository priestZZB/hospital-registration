// 全局变量
let workdays;
let offices;
let rooms;
let doctor;
let medicines;
let projects;
let currentPage = {
    patients: 1,
    workday: 1,
    apply: 1
};

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function () {

    // 初始化侧边栏菜单点击事件
    initSidebar();

    // 加载数据
    loadDoctorProfile();
    loadPatients();
    loadWorkdays();
    loadApplications();
    loadOffices();
    loadRooms();
    loadMedicine();
    loadProject();

    // 初始化表单事件
    initForms();
});

// 初始化侧边栏
function initSidebar() {
    const menuItems = document.querySelectorAll('.sidebar-menu li');
    menuItems.forEach(item => {
        item.addEventListener('click', function () {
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
            switch (target) {
                case 'patients':
                    loadPatients();
                    break;
                case 'workday':
                    loadWorkdays();
                    break;
                case 'apply':
                    loadApplications();
                    break;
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
    sessionStorage.removeItem('doctorId');

    // 跳转到登录页面
    window.location.href = contextPath + '/login';
}

//加载科室信息
function loadOffices() {
    fetch(`${contextPath}/doctor/offices`)
    .then(response => response.json())
    .then(data => {
        if (data.code === 200){
            offices = data.data.data;
        }else {
            console.error('获取科室信息失败:', data.message);
        }
    })
    .catch(error => {
        console.error('获取科室信息出错:', error);
    });
}

function loadRooms() {
    fetch(`${contextPath}/doctor/rooms`)
    .then(response => response.json())
    .then(data => {
        if (data.code === 200){
            rooms = data.data.data;
        }else {
            console.error('获取科室信息失败:', data.message);
        }
    })
    .catch(error => {
        console.error('获取科室信息出错:', error);
    });
}

//加载药品信息
function loadMedicine() {
    fetch(`${contextPath}/doctor/medicine`)
    .then(response => response.json())
    .then(data => {
        if (data.code === 200){
            medicines = data.data.data;
        }else {
            console.error('获取药品信息失败:', data.message);
        }
    })
    .catch(error => {
        console.error('获取药品信息出错:', error);
    });
}

//加载项目信息
function loadProject() {
    fetch(`${contextPath}/doctor/project`)
    .then(response => response.json())
    .then(data => {
        if (data.code === 200){
            projects = data.data.data;
        }else {
            console.error('获取项目信息失败:', data.message);
        }
    })
    .catch(error => {
        console.error('获取项目信息出错:', error);
    });
}
// 加载医生个人信息
function loadDoctorProfile() {
    fetch(`${contextPath}/doctor/profile`)
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                // 获取数组中的第一个医生对象
                doctor = data.data.data[0];
                displayDoctorProfile(doctor);
            } else {
                console.error('获取医生信息失败:', data.message);
            }
        })
        .catch(error => {
            console.error('获取医生信息出错:', error);
        });
}

// 显示医生个人信息
function displayDoctorProfile(doctor) {
    document.getElementById('doctor-account').textContent = doctor.account;
    document.getElementById('doctor-name').textContent = doctor.name;
    // 处理性别显示 (1表示男性，2表示女性)
    document.getElementById('doctor-gender').textContent = doctor.gender === 0? '男' : '女';
    document.getElementById('doctor-age').textContent = doctor.age;
    document.getElementById('doctor-office').textContent = doctor.officeName;
    document.getElementById('doctor-room').textContent = doctor.roomName;
    // 使用career字段而不是title字段
    document.getElementById('doctor-title').textContent = getCareer(doctor.career);
    document.getElementById('doctor-hiredate').textContent = doctor.createTime;
    // 使用description字段而不是detail字段
    document.getElementById("doctor-detail").textContent = doctor.description;

    // 显示照片，只显示上半部分，并设置为圆形
    const photoElement = document.getElementById('doctor-photo');
    if (doctor.magic) {
        photoElement.src = doctor.magic;
        photoElement.style.display = 'block';
        photoElement.style.width = '150px';
        photoElement.style.height = '150px';
        photoElement.style.objectFit = 'cover';
        photoElement.style.objectPosition = 'top';
        photoElement.style.borderRadius = '50%';
    } else {
        photoElement.style.display = 'none';
    }

    // 设置编辑表单的初始值
    document.getElementById('edit-doctor-id').value = doctor.id;
    document.getElementById('edit-doctor-name').value = doctor.name;
    // 处理性别选择框的值
    document.getElementById('edit-doctor-gender').value = doctor.gender === 0 ? '男' : '女';
    document.getElementById('edit-doctor-age').value = doctor.age;
    // 使用career字段而不是title字段
    document.getElementById('edit-doctor-title').value = doctor.career;
    document.getElementById('edit-doctor-description').value= doctor.description;
}

function getCareer(career) {
    switch (career) {
        case 1:
            return '医士/医师';
        case 2:
            return '主治医师';
        case 3:
            return ' 副主任医师';
        case 4:
            return '主任医师';
        default:
            return '';
    }
}

function generateOptions() {
    document.getElementById('edit-doctor-office').addEventListener('focus',function (){
        if (this.children.length <= 1) { // 只有默认选项时才生成选项列表
            const select = document.getElementById('edit-doctor-office');
            while (select.options.length > 1) select.remove();
            const option = document.createElement('option');
            option.value = doctor.officeId;
            option.text = doctor.officeName;
            select.appendChild(option);
            offices.forEach(office => {
                const option = document.createElement('option');
                option.value = office.id;
                option.text = office.officeName;
                select.appendChild(option);
            });
        }
    });
    document.getElementById('edit-doctor-room').addEventListener('focus',function (){
        if (this.children.length <= 1) { // 只有默认选项时才生成选项列表
            const select = document.getElementById('edit-doctor-room');
            while (select.options.length > 1) select.remove();
            const option = document.createElement('option');
            option.value = doctor.roomId;
            option.text = doctor.roomName;
            rooms.forEach(room => {
                const option = document.createElement('option');
                option.value = room.id;
                option.text = room.roomName;
                select.appendChild(option);
            });
        }
    });
}

// 初始化表单事件
function initForms() {
    // 编辑按钮点击事件
    document.getElementById('edit-profile-btn').addEventListener('click', function () {
        document.getElementById('edit-profile-form').style.display = 'block';
        generateOptions();
        this.style.display = 'none';
    });

    // 取消编辑按钮点击事件
    document.getElementById('cancel-edit-btn').addEventListener('click', function () {
        document.getElementById('edit-profile-form').style.display = 'none';
        document.getElementById('edit-profile-btn').style.display = 'block';
    });

    // 编辑表单提交事件
    document.getElementById('doctor-edit-form').addEventListener('submit', function (e) {
        e.preventDefault();
        updateDoctorProfile();
    });

    // 请假申请表单提交事件
    document.getElementById('leave-apply-form').addEventListener('submit', function (e) {
        e.preventDefault();
        submitLeaveApplication();
    });

    // 关闭模态框事件
    const closeButtons = document.querySelectorAll('.close');
    closeButtons.forEach(button => {
        button.addEventListener('click', function () {
            this.closest('.modal').style.display = 'none';
        });
    });

    // 点击模态框外部关闭模态框
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.addEventListener('click', function (e) {
            if (e.target === this) {
                this.style.display = 'none';
            }
        });
    });
}

// 更新医生个人信息
function updateDoctorProfile() {
    // 获取表单元素
    const form = document.getElementById('doctor-edit-form');
    
    // 直接从表单元素中获取值，而不是通过FormData
    const name = document.getElementById('edit-doctor-name').value;
    const gender = document.getElementById('edit-doctor-gender').value;
    const age = document.getElementById('edit-doctor-age').value;
    const officeId = document.getElementById('edit-doctor-office').value;
    const roomId = document.getElementById('edit-doctor-room').value;
    const career = document.getElementById('edit-doctor-title').value;
    const description = document.getElementById('edit-doctor-description').value;
    const magic = document.getElementById('edit-doctor-photo').files[0];

    // 调试信息
    console.log('Form values:');
    console.log('Name:', name);
    console.log('Gender:', gender);
    console.log('Age:', age);
    console.log('Office ID:', officeId);
    console.log('Room ID:', roomId);
    console.log('Career:', career);
    console.log('Description:', description);
    console.log('Magic file:', magic);

    // 检查必填字段
    if (!name || !gender || !age || !officeId || !roomId || !career || !description) {
        alert('请填写所有必填字段');
        return;
    }

    // 手动构建参数对象以确保正确传递
    const requestData = new FormData();
    requestData.append('name', name);
    requestData.append('gender', gender);
    requestData.append('age', age);
    requestData.append('officeId', officeId);
    requestData.append('roomId', roomId);
    requestData.append('career', career);
    requestData.append('description', description);

    if (magic) {
        requestData.append('magic', magic);
    }

    // 调试信息
    for (let pair of requestData.entries()) {
        console.log(pair[0] + ': ' + pair[1]);
    }

    fetch(`${contextPath}/doctor/update`, {
        method: 'PUT',
        body: requestData
    })
        .then(response => {
            // 先尝试获取响应的Content-Type
            const contentType = response.headers.get('content-type');

            // 检查是否为JSON格式，或者直接尝试解析
            if (contentType && contentType.includes('application/json')) {
                return response.json();
            } else {
                // 即使Content-Type不明确，也尝试解析为JSON
                return response.clone().json().catch(() => {
                    // 如果JSON解析失败，再尝试作为文本读取
                    return response.text().then(text => {
                        throw new Error('服务器返回了非JSON响应: ' + text.substring(0, 100) + '...');
                    });
                });
            }
        })
        .then(data => {
            if (data.code === 200) {
                alert('医生信息更新成功');
                // 隐藏编辑表单
                document.getElementById('edit-profile-form').style.display = 'none';
                document.getElementById('edit-profile-btn').style.display = 'block';
                // 重新加载医生信息
                loadDoctorProfile();
            } else {
                alert('更新失败: ' + data.message);
            }
        })
        .catch(error => {
            console.error('更新医生信息出错:', error);
            alert('更新医生信息时发生错误: ' + error.message);
        });
}

// 显示请假申请模态框
function showLeaveApplyModal() {
    document.getElementById('leave-apply-modal').style.display = 'block';
    document.getElementById("apply-workday-id").addEventListener("focus",function (){
        if(this.children.length<=1){
            generateWorkday(this.id)
        }
    })
}

// 提交请假申请
function submitLeaveApplication() {
    const applyData = {
        doctorId: document.getElementById('apply-doctor-id').value,
        workdayId: document.getElementById('apply-workday-id').value,
        reason: document.getElementById('apply-reason').value,
        request:document.getElementById('apply-request').value
    };

    fetch(`${contextPath}/doctor/apply`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(applyData)
    })
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                alert('请假申请提交成功');
                // 关闭模态框
                document.getElementById('leave-apply-modal').style.display = 'none';
                // 重置表单
                document.getElementById('leave-apply-form').reset();
                // 重新加载申请列表
                loadApplications();
            } else {
                alert('提交失败: ' + data.message);
            }
        })
        .catch(error => {
            console.error('提交请假申请出错:', error);
            alert('提交请假申请时发生错误');
        });
}

function generateWorkday(selectId){
    const select=document.getElementById(selectId);
    while (select.options.length > 1) select.remove();
    workdays.forEach(workday => {
        const option = document.createElement('option');
        option.value = workday.id;
        option.text = workday.startWorktime+'~'+workday.endWorktime;
        select.appendChild(option);
    });
}

// 加载患者信息
function loadPatients(page = 1) {
    currentPage.patients = page;

    const name = document.getElementById('patient-name-search').value;

    const workdayIdSelect= document.getElementById('workday-id-search');
    workdayIdSelect.addEventListener('focus',function (){
        if(this.children.length<=1){
            generateWorkday(this.id);
        }
    })
    const workdayId = workdayIdSelect.value;
    let url = `${contextPath}/doctor/record?page=${page}&size=10`;
    if (name) {
        // 注意：当前后端接口不支持按患者姓名查询，需要后端支持
        url += `&name=${encodeURIComponent(name)}`;
    }
    if (workdayId) {
        url += `&workdayId=${workdayId}`;
    }

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                displayPatients(data.data.data);
                renderPagination('patients-pagination', data.data.page, data.data.total, loadPatients);
            } else {
                console.error('获取患者信息失败:', data.message);
            }
        })
        .catch(error => {
            console.error('获取患者信息出错:', error);
        });
}

// 显示患者信息
function displayPatients(records) {
    const tbody = document.querySelector('#patients-table tbody');
    tbody.innerHTML = '';

    if (!records || records.length === 0) {
        const tr = document.createElement('tr');
        const td = document.createElement('td');
        td.colSpan = 7;
        td.textContent = '暂无患者信息';
        td.style.textAlign = 'center';
        tr.appendChild(td);
        tbody.appendChild(tr);
        return;
    }

    records.forEach(record => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${record.id || ''}</td>
            <td>${record.patientName || ''}</td>
            <td>${record.patientGender == 0 ? '男' : '女'}</td>
            <td>${record.patientAge || ''}</td>
            <td>${record.patientPhone || ''}</td>
            <td>${record.createTime || ''}</td>
            <td>${getRecordStatus(record.state)}</td>
            <td>
            <button class="choose-btn" id="operation" onclick="loadPatientDetail(${record.patientId},${record.id})">选择</button>
            <button class="choose-btn" onclick="accomplish(${record.id})">完成</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function accomplish(recordId){
    fetch(`${contextPath}/doctor/accomplish`,{
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            recordId:recordId,
            success: true
        })
    })
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                alert('完成成功');
                loadPatients();
            } else {
                alert('完成失败: ' + data.message);
            }
        })
        .catch(error => {
            console.error('完成出错:', error);
            alert('完成时发生错误: ' + error.message);
        })
}

function loadPatientDetail(patientId,recordId){
    fetch(`${contextPath}/doctor/patient?patientId=${patientId}`)
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                displayPatient(data.data.data[0],recordId);
            } else {
                console.error('获取患者信息失败:', data.message);
            }
        })
        .catch(error => {
            console.error('获取患者信息出错:', error);
        });
}

function displayPatient(patient,recordId) {
    // 填充患者基本信息
    document.getElementById('patient-account').textContent = patient.account || '';
    document.getElementById('patient-name').textContent = patient.name || '';
    document.getElementById('patient-gender').textContent = patient.gender === 0 ? '男' : '女';
    document.getElementById('patient-age').textContent = patient.age || '';
    
    // 清空并填充挂号记录表格
    const recordsTableBody = document.getElementById('records-table-body');
    recordsTableBody.innerHTML = '';
    
    // 检查是否有挂号记录
    if (patient.registrationRecords && patient.registrationRecords.length > 0) {
        patient.registrationRecords.forEach(record => {
            const tr = document.createElement('tr');
            tr.id = `record-${record.id}`;
            tr.innerHTML = `
                <td>${record.doctorName || ''}</td>
                <td>${record.medicine || ''}</td>
                <td>${record.project || ''}</td>
            `;
            recordsTableBody.appendChild(tr);
        });
    } else {
        const tr = document.createElement('tr');
        const td = document.createElement('td');
        td.colSpan = 3;
        td.textContent = '暂无挂号记录';
        td.style.textAlign = 'center';
        tr.appendChild(td);
        recordsTableBody.appendChild(tr);
    }
    
    // 显示模态框
    document.getElementById('patient-detail-modal').style.display = 'block';
    document.getElementById('finish').hidden=true;
    document.getElementById('diagnosis').addEventListener('click',function (){
        diagnosisPatient(recordId);
        this.hidden=true;
        document.getElementById('finish').hidden=false;
    })
}

function diagnosisPatient(recordId){
    const row = document.getElementById(`record-${recordId}`);
    if(row){
        // 滚动到该行使其可见
        row.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // 创建药品搜索下拉框
        const medicineDropdown = createSearchDropdown('diagnosis-medicine', 'medicine', medicines, 'medicineName', '请选择药品');
        
        // 创建项目搜索下拉框
        const projectDropdown = createSearchDropdown('diagnosis-project', 'project', projects, 'projectName', '请选择项目');
        
        // 更新行内容
        row.innerHTML = `
            <td>${row.children[0].textContent}</td>
            <td></td>
            <td></td>
        `;
        
        // 将下拉框添加到单元格中
        row.children[1].appendChild(medicineDropdown);
        row.children[2].appendChild(projectDropdown);
    }
    
    document.getElementById('finish').addEventListener('click',function (){
        finishDiagnosis(recordId);
        this.hidden=true;
        document.getElementById('diagnosis').hidden=false;
    });
}

function finishDiagnosis(recordId){
    // 获取药品和项目的值
    const medicineContainer = document.getElementById('diagnosis-medicine-container');
    const projectContainer = document.getElementById('diagnosis-project-container');
    
    const medicineInput = medicineContainer.querySelector('input[type="text"]');
    const projectInput = projectContainer.querySelector('input[type="text"]');
    
    const medicine = medicineInput.value;
    const project = projectInput.value;
    
    const row = document.getElementById(`record-${recordId}`);
    if(row){
        row.innerHTML=`
            <td>${row.children[0].textContent}</td>
            <td>${medicine}</td>
            <td>${project}</td>
        `;
    }
    
    fetch(`${contextPath}/doctor/diagnosis`,{
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            recordId: recordId,
            medicine: medicine,
            project: project
        })
    })
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                alert('诊断成功');
                loadPatients();
            } else {
                alert('诊断失败: ' + data.message);
            }
        })
        .catch(error => {
            console.error('诊断出错:', error);
            alert('诊断时发生错误');
        });
}

function getRecordStatus(status) {
    switch (status) {
        case 0:
            return '已取消';
        case 1:
            return '等待中';
        case 2:
            return '已完成';
        case 3:
            return '未支付';
        case 4:
            return '已退号';
        default:
            return '未知状态';
    }
}

// 查询患者
function searchPatients() {
    loadPatients(1);
}

// 加载工作时间表
function loadWorkdays(page = 1) {
    currentPage.workday = page;

    const beginTime = document.getElementById('workday-begin-time').value;
    const endTime = document.getElementById('workday-end-time').value;

    let url = `${contextPath}/doctor/workday?page=${page}&size=10`;
    if (beginTime) {
        // 将 HTML5 datetime-local 格式 (yyyy-MM-ddTHH:mm) 转换为后端期望的格式 (yyyy-MM-dd HH:mm:ss)
        const formattedBeginTime = beginTime.replace('T', ' ') + ':00';
        url += `&begin=${encodeURIComponent(formattedBeginTime)}`;
    }
    if (endTime) {
        // 将 HTML5 datetime-local 格式 (yyyy-MM-ddTHH:mm) 转换为后端期望的格式 (yyyy-MM-dd HH:mm:ss)
        const formattedEndTime = endTime.replace('T', ' ') + ':00';
        url += `&end=${encodeURIComponent(formattedEndTime)}`;
    }

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                workdays=data.data.data;
                displayWorkdays(workdays);
                renderPagination('workday-pagination', data.data.page, data.data.total, loadWorkdays);
            } else {
                console.error('获取工作时间表失败:', data.message);
            }
        })
        .catch(error => {
            console.error('获取工作时间表出错:', error);
        });
}

// 显示工作时间表
function displayWorkdays(workdays) {
    const tbody = document.querySelector('#workday-table tbody');
    tbody.innerHTML = '';

    if (!workdays || workdays.length === 0) {
        const tr = document.createElement('tr');
        const td = document.createElement('td');
        td.colSpan = 6;
        td.textContent = '暂无工作时间安排';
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
            <td>${workday.createTime || ''}</td>
        `;
        tbody.appendChild(tr);
    });
}

// 查询工作时间
function searchWorkdays() {
    loadWorkdays(1);
}

// 加载请假申请
function loadApplications(page = 1) {
    currentPage.apply = page;

    let url = `${contextPath}/doctor/apply?page=${page}&size=10`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                displayApplications(data.data.data);
                renderPagination('apply-pagination', data.data.page, data.data.total, loadApplications);
            } else {
                console.error('获取请假申请失败:', data.message);
            }
        })
        .catch(error => {
            console.error('获取请假申请出错:', error);
        });
}

// 显示请假申请
function displayApplications(applications) {
    const tbody = document.querySelector('#apply-table tbody');
    tbody.innerHTML = '';

    if (!applications || applications.length === 0) {
        const tr = document.createElement('tr');
        const td = document.createElement('td');
        td.colSpan = 5;
        td.textContent = '暂无请假申请';
        td.style.textAlign = 'center';
        tr.appendChild(td);
        tbody.appendChild(tr);
        return;
    }

    applications.forEach(apply => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${apply.id || ''}</td>
            <td>${apply.startWorkTime || ''}~${apply.endWorkTime || ''}</td>
            <td>${apply.reason || ''}</td>
            <td>${apply.request === 0 ? '停诊' : "出诊"}</td>
            <td>${formatApplyStatus(apply.state) || ''}</td>
            <td>${apply.createTime || ''}</td>
        `;
        tbody.appendChild(tr);
    });
}

// 格式化申请状态显示
function formatApplyStatus(status) {
    switch (status) {
        case 0:
            return '已拒绝';
        case 1:
            return '已批准';
        case 2:
            return '待处理';
        default:
            return '未知';
    }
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

// 创建搜索下拉框组件
function createSearchDropdown(id, type, data, nameField, placeholder) {
    // 创建容器
    const container = document.createElement('div');
    container.className = 'search-dropdown-container';
    container.id = id + '-container';
    
    // 创建相对定位容器
    const relativeContainer = document.createElement('div');
    relativeContainer.className = 'relative';
    
    // 创建搜索输入框
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.id = id;
    searchInput.className = 'search-dropdown-input form-control';
    searchInput.placeholder = placeholder;
    searchInput.autocomplete = 'off';
    
    // 创建隐藏的值存储字段
    const hiddenInput = document.createElement('input');
    hiddenInput.type = 'hidden';
    hiddenInput.id = id + '-value';
    hiddenInput.name = type;
    
    // 创建下拉箭头按钮
    const toggleButton = document.createElement('button');
    toggleButton.type = 'button';
    toggleButton.className = 'search-dropdown-toggle';
    toggleButton.innerHTML = '<i class="fas fa-chevron-down"></i>';
    
    // 创建下拉列表容器
    const dropdownList = document.createElement('div');
    dropdownList.className = 'search-dropdown-list';
    dropdownList.style.display = 'none';
    
    // 创建推荐选项区域
    const recommendedOptions = document.createElement('div');
    recommendedOptions.className = 'recommended-options';
    
    const recommendedHeader = document.createElement('div');
    recommendedHeader.className = 'dropdown-header';
    recommendedHeader.textContent = '推荐选项';
    
    const optionsList = document.createElement('ul');
    optionsList.className = 'options-list';
    
    // 填充选项
    if (data && data.length > 0) {
        data.forEach(item => {
            const li = document.createElement('li');
            li.className = 'dropdown-item';
            li.textContent = item[nameField];
            li.dataset.value = item[nameField];
            
            li.addEventListener('click', function() {
                searchInput.value = item[nameField];
                hiddenInput.value = item[nameField];
                dropdownList.style.display = 'none';
                searchInput.blur();
            });
            
            li.addEventListener('mouseenter', function() {
                optionsList.querySelectorAll('li').forEach(i => i.classList.remove('active'));
                li.classList.add('active');
            });
            
            optionsList.appendChild(li);
        });
    }
    
    recommendedOptions.appendChild(recommendedHeader);
    recommendedOptions.appendChild(optionsList);
    dropdownList.appendChild(recommendedOptions);
    
    // 组装元素
    const inputContainer = document.createElement('div');
    inputContainer.className = 'search-input-container';
    inputContainer.appendChild(searchInput);
    inputContainer.appendChild(toggleButton);
    
    relativeContainer.appendChild(inputContainer);
    relativeContainer.appendChild(dropdownList);
    container.appendChild(relativeContainer);
    container.appendChild(hiddenInput);
    
    // 添加事件监听器
    searchInput.addEventListener('focus', function() {
        dropdownList.style.display = 'block';
        filterOptions(searchInput, optionsList, data, nameField);
        adjustDropdownPosition(dropdownList, container);
    });
    
    searchInput.addEventListener('input', function() {
        filterOptions(searchInput, optionsList, data, nameField);
    });
    
    // 添加键盘导航支持
    searchInput.addEventListener('keydown', function(e) {
        const items = Array.from(optionsList.querySelectorAll('li:not([style*="display: none"])'));
        if (items.length === 0) return;
        
        const currentIndex = items.findIndex(item => item.classList.contains('active'));
        
        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault();
                if (currentIndex >= 0) {
                    items[currentIndex].classList.remove('active');
                }
                const nextIndex = currentIndex === items.length - 1 ? 0 : currentIndex + 1;
                items[nextIndex].classList.add('active');
                items[nextIndex].scrollIntoView({ block: 'nearest' });
                break;
            case 'ArrowUp':
                e.preventDefault();
                if (currentIndex >= 0) {
                    items[currentIndex].classList.remove('active');
                }
                const prevIndex = currentIndex <= 0 ? items.length - 1 : currentIndex - 1;
                items[prevIndex].classList.add('active');
                items[prevIndex].scrollIntoView({ block: 'nearest' });
                break;
            case 'Enter':
                e.preventDefault();
                if (currentIndex >= 0) {
                    const selectedItem = items[currentIndex];
                    searchInput.value = selectedItem.textContent;
                    hiddenInput.value = selectedItem.dataset.value;
                    dropdownList.style.display = 'none';
                    searchInput.blur();
                }
                break;
            case 'Escape':
                dropdownList.style.display = 'none';
                searchInput.blur();
                break;
        }
    });
    
    toggleButton.addEventListener('click', function(e) {
        e.stopPropagation();
        if (dropdownList.style.display === 'block') {
            dropdownList.style.display = 'none';
        } else {
            dropdownList.style.display = 'block';
            searchInput.focus();
            filterOptions(searchInput, optionsList, data, nameField);
            adjustDropdownPosition(dropdownList, container);
        }
    });
    
    // 点击其他地方隐藏下拉列表
    document.addEventListener('click', function(e) {
        if (!container.contains(e.target)) {
            dropdownList.style.display = 'none';
        }
    });
    
    // 监听窗口大小变化，重新调整下拉框位置
    window.addEventListener('resize', function() {
        if (dropdownList.style.display === 'block') {
            adjustDropdownPosition(dropdownList, container);
        }
    });
    
    return container;
}

// 过滤选项
function filterOptions(input, optionsList, data, nameField) {
    const query = input.value.toLowerCase();
    const items = optionsList.querySelectorAll('li');
    
    items.forEach(item => {
        const text = item.textContent.toLowerCase();
        if (text.includes(query)) {
            item.style.display = '';
        } else {
            item.style.display = 'none';
        }
    });
    
    // 移除所有激活状态
    items.forEach(item => item.classList.remove('active'));
}

// 调整下拉框位置，确保不会被容器裁剪
function adjustDropdownPosition(dropdownList, container) {
    // 获取模态框内容区域
    const modalContent = container.closest('.modal-content');
    if (!modalContent) return;
    
    // 获取元素位置信息
    const containerRect = container.getBoundingClientRect();
    const modalRect = modalContent.getBoundingClientRect();
    const dropdownHeight = dropdownList.offsetHeight;
    
    // 检查下方空间是否足够
    const spaceBelow = modalRect.bottom - containerRect.bottom;
    const spaceAbove = containerRect.top - modalRect.top;
    
    // 如果下方空间不足且上方空间足够，将下拉框显示在上方
    if (spaceBelow < dropdownHeight + 10 && spaceAbove > dropdownHeight + 10) {
        dropdownList.style.top = 'auto';
        dropdownList.style.bottom = '100%';
        dropdownList.style.marginTop = '0';
        dropdownList.style.marginBottom = '5px';
    } else {
        // 默认显示在下方
        dropdownList.style.top = '100%';
        dropdownList.style.bottom = 'auto';
        dropdownList.style.marginTop = '5px';
        dropdownList.style.marginBottom = '0';
    }
}