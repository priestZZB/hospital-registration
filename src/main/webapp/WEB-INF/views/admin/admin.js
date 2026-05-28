// 全局变量
const contextPath = '/hospital_registration_war';  // 根据实际部署路径调整
let offices;
let rooms;
let doctors;
let currentPage = {
    office: 1,
    room: 1,
    doctor: 1,
    worktime: 1,
    apply: 1,
    patient: 1,
    log: 1
};

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function () {
    // 初始化侧边栏点击事件
    initSidebar();

    // 初始化控制台数据
    loadDashboardData();

    // 初始化Modal关闭事件
    initModal();

    // 添加必要的样式
    addStyles();

    // 默认加载控制台页面数据
    loadOfficeData();
    loadRoomData();
    loadDoctorData();
    loadWorktimeData();
    loadApplyData();
    loadPatientData();
    loadMedicineData();
    loadProjectData();
});

// 初始化侧边栏
function initSidebar() {
    const menuItems = document.querySelectorAll('.sidebar-menu li');
    menuItems.forEach(item => {
        item.addEventListener('click', function () {
            const target = this.getAttribute('data-target');

            // 更新活动菜单项
            menuItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');

            // 显示对应的内容区域
            showContent(target);

            // 根据目标加载相应数据
            switch (target) {
                case 'dashboard':
                    loadDashboardData();
                    break;
                case 'office':
                    loadOfficeData();
                    break;
                case 'room':
                    loadRoomData();
                    break;
                case 'doctor':
                    loadDoctorData();
                    break;
                case 'worktime':
                    loadWorktimeData();
                    break;
                case 'apply':
                    loadApplyData();
                    break;
                case 'patient':
                    loadPatientData();
                    break;
                case 'medicine':
                    loadMedicineData();
                    break;
                case 'project':
                    loadProjectData();
                    break;
                case 'logout':
                    window.location.href = contextPath + '/login';
                    break;
            }
        });
    });
}

// 显示内容区域
function showContent(target) {
    // 隐藏所有内容区域
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });

    // 显示目标内容区域（如果存在）
    const targetElement = document.getElementById(target);
    if (targetElement) {
        targetElement.classList.add('active');
    }
}

// 初始化Modal
function initModal() {
    const modal = document.getElementById('modal');
    const closeBtn = document.querySelector('.close');

    closeBtn.onclick = function () {
        modal.style.display = 'none';
    }

    window.onclick = function (event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    }
}

// 加载控制台数据
function loadDashboardData() {
    // 加载科室总数
    fetch(contextPath + '/admin/office?page=1&size=1')
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                document.getElementById('office-count').textContent = data.data.total;
            }
        })
        .catch(error => console.error('Error:', error));

    // 加载诊室总数
    fetch(contextPath + '/admin/room?page=1&size=1')
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                document.getElementById('room-count').textContent = data.data.total;
            }
        })
        .catch(error => console.error('Error:', error));

    // 加载医生总数
    fetch(contextPath + '/admin/doctor?page=1&size=1')
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                document.getElementById('doctor-count').textContent = data.data.total;
            }
        })
        .catch(error => console.error('Error:', error));

    // 加载待处理申请
    fetch(contextPath + '/admin/apply/pending?page=1&size=1')
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                document.getElementById('pending-apply-count').textContent = data.data.total;
            }
        })
        .catch(error => console.error('Error:', error));

    // 加载近期日志
    loadLogData();
}

// 加载日志数据
function loadLogData(page = 1) {
    fetch(`${contextPath}/admin/log?page=${page}&size=10`)
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                const logs = data.data.data;
                const tbody = document.querySelector('#log-table tbody');
                tbody.innerHTML = '';

                logs.forEach(log => {
                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td>${log.operationTime || ''}</td>
                        <td>${getLogType(log.operation)}</td>
                        <td>${log.detail || ''}</td>
                    `;
                    tbody.appendChild(row);
                });

                // 更新分页控件
                renderPagination('log', data.data.total, data.data.size, page, function(targetPage) {
                    loadLogData(targetPage);
                });
            }
        })
        .catch(error => console.error('Error:', error));
}

// 获取日志类型描述
function getLogType(operation) {
    // 确保 operation 存在再进行操作
    if (!operation) return '未知';

    // 根据操作名称判断操作类型
    switch (operation.toString().substring(0, 1)) {
        case '0':
            return '删除';
        case '1':
            return '添加';
        case '2':
            return '修改';
    }
}

// 加载科室数据
function loadOfficeData(page = 1) {
    currentPage.office = page;
    const searchName = document.getElementById('office-search').value;

    fetch(`${contextPath}/admin/office?officeName=${encodeURIComponent(searchName)}&page=${page}&size=10`)
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                offices = data.data.data;
                const tbody = document.querySelector('#office-table tbody');
                tbody.innerHTML = '';

                offices.forEach(office => {
                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td>${office.id}</td>
                        <td>${office.officeName}</td>
                        <td>${office.doctorNum}</td>
                        <td>${office.description}</td>
                        <td>${office.createTime}</td>
                        <td>${office.updateTime}</td>
                        <td>
                            <button class="choose-btn" onclick="showEditOfficeModal(${office.id}, '${office.officeName}',${office.doctorNum},'${office.description}')">编辑</button>
                            <button class="cancel-btn" onclick="deleteOffice(${office.id})">删除</button>
                        </td>
                    `;
                    tbody.appendChild(row);
                });

                // 更新分页控件
                renderPagination('office', data.data.total, data.data.size, page, function(targetPage) {
                    loadOfficeData(targetPage);
                });
            }
        })
        .catch(error => console.error('Error:', error));
}

// 搜索科室
function searchOffice() {
    loadOfficeData(1);
    // 清空搜索框
    document.getElementById('office-search').value = '';
}

// 显示新增科室Modal
function showAddOfficeModal() {
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modal-body');

    modalBody.innerHTML = `
        <h2>新增科室</h2>
        <form class="modal-form" id="add-office-form">
            <div class="form-group">
                <label for="office-name">科室名称:</label>
                <input type="text" id="office-name" name="name" required>
            </div>
            <div class="form-group">
                <label for="office-doctorNum">医生数量:</label>
                <input type="text" id="office-doctorNum" name="doctorNum" value="20" required>
            </div>
            <div class="form-group">
                <label for="office-description">科室描述:</label>
                <input type="text" id="office-description" name="description" required>
            </div>
            <button type="submit">添加</button>
        </form>
    `;

    // 绑定表单提交事件
    document.getElementById('add-office-form').addEventListener('submit', function (e) {
        e.preventDefault();
        addOffice();
    });

    modal.style.display = 'block';
}

// 添加科室
function addOffice() {
    const form = document.getElementById('add-office-form');
    const formData = new FormData(form);
    const office = {
        officeName: formData.get('name'),
        doctorNum: formData.get('doctorNum'),
        description: formData.get('description')
    };

    fetch(`${contextPath}/admin/office`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(office)
    })
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                alert('科室添加成功');
                document.getElementById('modal').style.display = 'none';
                loadOfficeData();
            } else {
                alert('科室添加失败: ' + data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('科室添加失败');
        });
}

// 显示编辑科室Modal
function showEditOfficeModal(id, name, doctorNum, description) {
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modal-body');

    modalBody.innerHTML = `
        <h2>编辑科室</h2>
        <form class="modal-form" id="edit-office-form">
            <input type="hidden" id="edit-office-id" name="id" value="${id}">
            <div class="form-group">
                <label for="edit-office-name">科室名称:</label>
                <input type="text" id="edit-office-name" name="name" value="${name}" required>
            </div> 
            <div class="form-group">
                <label for="edit-office-doctorNum">医生数量:</label>
                <input type="text" id="edit-office-doctorNum" name="doctorNum" value="${doctorNum}" required>
            </div> 
            <div class="form-group">
                <label for="edit-office-description">科室描述:</label>
                <input type="text" id="edit-office-description" name="description" value="${description}" required>
            </div>
            <button type="submit">保存</button>
        </form>
    `;

    // 绑定表单提交事件
    document.getElementById('edit-office-form').addEventListener('submit', function (e) {
        e.preventDefault();
        updateOffice();
    });

    modal.style.display = 'block';
}

// 更新科室
function updateOffice() {
    const form = document.getElementById('edit-office-form');
    const formData = new FormData(form);

    const office = {
        id: formData.get('id'),
        officeName: formData.get('name'),
        doctorNum: formData.get('doctorNum'),
        description: formData.get('description')
    };

    fetch(`${contextPath}/admin/office`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(office)
    })
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                alert('科室更新成功');
                document.getElementById('modal').style.display = 'none';
                loadOfficeData();
            } else {
                alert('科室更新失败: ' + data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('科室更新失败');
        });
}

// 删除科室
function deleteOffice(id) {
    if (!confirm('确定要删除这个科室吗？')) {
        return;
    }
    fetch(`${contextPath}/admin/office/${id}`, {
        method: 'DELETE'
    })
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                alert('科室删除成功');
                loadOfficeData();
            } else {
                alert('科室删除失败: ' + data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('科室删除失败');
        });
}


// 加载诊室数据
function loadRoomData(page = 1) {
    currentPage.room = page;
    const searchName = document.getElementById('room-search').value;

    fetch(`${contextPath}/admin/room?roomName=${encodeURIComponent(searchName)}&page=${page}&size=10`)
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                rooms = data.data.data;
                const tbody = document.querySelector('#room-table tbody');
                tbody.innerHTML = '';

                rooms.forEach(room => {
                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td>${room.id}</td>
                        <td>${room.roomName}</td>
                        <td>${room.officeName}</td>
                        <td>${room.doctorNum}</td>
                        <td>${room.createTime}</td>
                        <td>${room.updateTime}</td>
                        <td>
                            <button class="choose-btn" onclick="showEditRoomModal(${room.id}, '${room.roomName}','${room.officeName}','${room.doctorNum}','${room.officeId}')">编辑</button>
                            <button class="cancel-btn" onclick="deleteRoom(${room.id})">删除</button>
                        </td>
                    `;
                    tbody.appendChild(row);
                });

                // 更新分页控件
                renderPagination('room', data.data.total, data.data.size, page, function(targetPage) {
                    loadRoomData(targetPage);
                });
            }
        })
        .catch(error => console.error('Error:', error));
}

// 搜索诊室
function searchRoom() {
    loadRoomData(1);
    // 清空搜索框
    document.getElementById('room-search').value = '';
}

// 显示新增诊室Modal
function showAddRoomModal() {
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modal-body');

    modalBody.innerHTML = `
        <h2>新增诊室</h2>
        <form class="modal-form" id="add-room-form">
            <div class="form-group">
                <label for="room-name">诊室名称:</label>
                <input type="text" id="room-name" name="name" required>
            </div>
            <div class="form-group">
                <label for="room-office-name">科室名称:</label>
                <select id="room-office-name" name="officeName" aria-label="科室名称" required>
                <option value="">请选择科室</option>
                </select>
            </div>
            <div class="form-group">
                <label for="room-doctor-num">医生数量:</label>
                <input type="number" id="room-doctor-num" name="doctorNum" value="4" required>
            </div>
            <button type="submit">添加</button>
        </form>
    `;

    // 绑定表单提交事件
    document.getElementById('add-room-form').addEventListener('submit', function (e) {
        e.preventDefault();
        addRoom();
    });

    // 为科室选择框绑定focus事件
    document.getElementById('room-office-name').addEventListener('focus', function () {
        if (this.children.length <= 1) { // 只有默认选项时才生成选项列表
            generateOfficeOptions(this.id);
        }
    });

    modal.style.display = 'block';
}

// 添加诊室
function addRoom() {
    const form = document.getElementById('add-room-form');
    const formData = new FormData(form);
    const room = {
        roomName: formData.get('name'),
        officeId: formData.get('officeName'),
        doctorNum: formData.get('doctorNum')
    };

    fetch(`${contextPath}/admin/room`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(room)
    })
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                alert('诊室添加成功');
                document.getElementById('modal').style.display = 'none';
                loadRoomData();
            } else {
                alert('诊室添加失败: ' + data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('诊室添加失败');
        });
}

// 显示编辑诊室Modal
function showEditRoomModal(id, name, officeName, doctorNum, officeId) {
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modal-body');

    modalBody.innerHTML = `
        <h2>编辑诊室</h2>
        <form class="modal-form" id="edit-room-form">
            <input type="hidden" id="edit-room-id" name="id" value="${id}">
            <div class="form-group">
                <label for="edit-room-name">诊室名称:</label>
                <input type="text" id="edit-room-name" name="name" value="${name}" required>
            </div>
            <div class="form-group">
                <label for="edit-room-officeName">科室名称:</label>
                <select id="edit-room-officeName" name="officeName" aria-label="科室名称" required>
                <option value="${officeId}">${officeName}</option>
                </select>
            </div>
            <div class="form-group">
                <label for="edit-room-doctorNum">医生数量:</label>
                <input type="text" id="edit-room-doctorNum" name="doctorNum" value="${doctorNum}" required>
            </div>
            <button type="submit">保存</button>
        </form>
    `;
    // 绑定表单提交事件
    document.getElementById('edit-room-form').addEventListener('submit', function (e) {
        e.preventDefault();
        updateRoom();
    });

    // 为科室选择框绑定focus事件
    document.getElementById('edit-room-officeName').addEventListener('focus', function () {
        if (this.children.length <= 1) { // 只有默认选项时才生成选项列表
            generateOfficeOptions(this.id);
        }
    });

    modal.style.display = 'block';
}

function generateOfficeOptions(selectId) {
    const select = document.getElementById(selectId);
    // 保存当前选中的值
    const selectedValue = select.value;
    
    // 清空选项，但保留默认选项（第一个选项）
    while (select.options.length > 1) {
        select.remove(1);
    }
    
    // 如果没有科室数据，先加载一次
    if (!offices || offices.length === 0) {
        // 发送请求获取所有科室数据
        fetch(`${contextPath}/admin/office?page=1&size=1000`)
            .then(response => response.json())
            .then(data => {
                if (data.code === 200) {
                    offices = data.data.data;
                    // 重新调用函数填充选项
                    generateOfficeOptions(selectId);
                }
            })
            .catch(error => console.error('Error:', error));
        return;
    }
    
    offices.forEach(office => {
        const option = document.createElement('option');
        option.value = office.id;
        option.text = office.officeName;
        select.appendChild(option);
    });
    
    // 恢复之前选中的值（如果仍然有效）
    if (selectedValue) {
        select.value = selectedValue;
    }
    
    // 为科室下拉框添加搜索功能
    addSearchFunctionality(select);
}

function generateRoomOptions(selectId, officeId = null) {
    const select = document.getElementById(selectId);
    // 保存当前选中的值
    const selectedValue = select.value;
    
    // 清空选项，但保留默认选项（第一个选项）
    while (select.options.length > 1) {
        select.remove(1);
    }
    
    // 如果提供了科室ID，则只显示该科室的诊室
    if (officeId) {
        // 直接从服务器获取特定科室的诊室
        fetch(`${contextPath}/admin/room?officeId=${officeId}&page=1&size=1000`)
            .then(response => response.json())
            .then(data => {
                if (data.code === 200) {
                    const roomData = data.data.data;
                    roomData.forEach(room => {
                        const option = document.createElement('option');
                        option.value = room.id;
                        option.text = room.roomName;
                        select.appendChild(option);
                    });
                    
                    // 恢复之前选中的值（如果仍然有效）
                    if (selectedValue) {
                        select.value = selectedValue;
                    }
                    
                    // 为诊室下拉框添加搜索功能
                    addSearchFunctionality(select);
                }
            })
            .catch(error => console.error('Error:', error));
        return;
    }
    
    // 如果没有诊室数据，先加载一次
    if (!rooms || rooms.length === 0) {
        // 发送请求获取所有诊室数据
        fetch(`${contextPath}/admin/room?page=1&size=1000`)
            .then(response => response.json())
            .then(data => {
                if (data.code === 200) {
                    rooms = data.data.data;
                    // 重新调用函数填充选项
                    generateRoomOptions(selectId, officeId);
                }
            })
            .catch(error => console.error('Error:', error));
        return;
    }
    
    rooms.forEach(room => {
        const option = document.createElement('option');
        option.value = room.id;
        option.text = room.roomName;
        select.appendChild(option);
    });
    
    // 恢复之前选中的值（如果仍然有效）
    if (selectedValue) {
        select.value = selectedValue;
    }
    
    // 为诊室下拉框添加搜索功能
    addSearchFunctionality(select);
}

// 为下拉框添加搜索功能
function addSearchFunctionality(selectElement) {
    // 检查是否已经添加了搜索框
    if (selectElement.previousElementSibling && 
        selectElement.previousElementSibling.tagName === 'INPUT' &&
        selectElement.previousElementSibling.placeholder === '搜索...') {
        // 如果已经存在搜索框，则直接返回
        return;
    }
    
    // 保存原始选项
    let originalOptions = Array.from(selectElement.options);
    
    // 创建搜索输入框
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = '搜索...';
    searchInput.style.width = '100%';
    searchInput.style.padding = '5px';
    searchInput.style.marginBottom = '5px';
    searchInput.style.boxSizing = 'border-box';
    
    // 将搜索框插入到select元素前面
    selectElement.parentNode.insertBefore(searchInput, selectElement);
    
    // 监听搜索输入事件
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        
        // 保存当前选中的值
        const selectedValue = selectElement.value;
        
        // 清空当前选项，但保留默认选项（第一个选项）
        while (selectElement.options.length > 1) {
            selectElement.remove(1);
        }
        
        // 过滤并添加匹配的选项
        originalOptions.forEach(option => {
            if (option.text.toLowerCase().includes(searchTerm) || 
                option.value.toString().toLowerCase().includes(searchTerm)) {
                const newOption = document.createElement('option');
                newOption.value = option.value;
                newOption.text = option.text;
                selectElement.appendChild(newOption);
            }
        });
        
        // 如果没有匹配项，添加一个提示选项
        if (selectElement.options.length === 1) { // 只有默认选项
            const noMatchOption = document.createElement('option');
            noMatchOption.disabled = true;
            noMatchOption.text = '未找到匹配项';
            selectElement.appendChild(noMatchOption);
        }
        
        // 恢复之前选中的值（如果仍然有效）
        selectElement.value = selectedValue;
    });
    
    // 监听select元素的focus事件，确保在每次打开时更新选项
    selectElement.addEventListener('focus', function() {
        // 更新原始选项列表
        originalOptions = Array.from(selectElement.options);
        
        // 触发搜索框的input事件以刷新选项
        searchInput.dispatchEvent(new Event('input'));
    });
    
    // 初始化时显示所有选项
    searchInput.dispatchEvent(new Event('input'));
}

// 更新诊室
function updateRoom() {
    const form = document.getElementById('edit-room-form');
    const formData = new FormData(form);

    const room = {
        id: formData.get('id'),
        roomName: formData.get('name'),
        officeId: formData.get('officeName'),
        doctorNum: formData.get('doctorNum')
    };

    fetch(`${contextPath}/admin/room?`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(room)
    })
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                alert('诊室更新成功');
                document.getElementById('modal').style.display = 'none';
                loadRoomData();
            } else {
                alert('诊室更新失败: ' + data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('诊室更新失败');
        });
}

// 删除诊室
function deleteRoom(id) {
    if (!confirm('确定要删除这个诊室吗？')) {
        return;
    }

    const adminId = 1; // 这里应该从会话中获取实际的管理员ID

    fetch(`${contextPath}/admin/room/${id}`, {
        method: 'DELETE'
    })
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                alert('诊室删除成功');
                loadRoomData();
            } else {
                alert('诊室删除失败: ' + data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('诊室删除失败');
        });
}

// 加载医生数据
function loadDoctorData(page = 1) {
    currentPage.doctor = page;
    const searchName = document.getElementById('doctor-search').value;
    const beginTime = document.getElementById('doctor-begin-time').value;
    const endTime = document.getElementById('doctor-end-time').value;

    let url = `${contextPath}/admin/doctor?doctorName=${encodeURIComponent(searchName)}&page=${page}&size=10`;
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
                doctors = data.data.data;
                const tbody = document.querySelector('#doctor-table tbody');
                tbody.innerHTML = '';

                doctors.forEach(doctor => {
                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td>${doctor.id}</td>
                        <td>${doctor.account}</td>
                        <td>${doctor.name}</td>
                        <td><img src="${doctor.magic}" alt="" style="width:80px; height:80px; object-fit:cover; object-position:top; border-radius:50%;"></td>
                        <td>${doctor.gender === 0 ? '男' : '女'}</td>
                        <td>${doctor.age}</td>
                        <td>${doctor.officeName || ''}</td>
                        <td>${doctor.roomName || ''}</td>
                        <td>${getCareer(doctor.career)}</td>
                        <td>${doctor.createTime}</td>
                        <td>${doctor.updateTime}</td>
                        <td>
                            <button class="choose-btn" onclick="showEditDoctorModal(${doctor.id},'${doctor.name}','${doctor.officeName || ''}','${doctor.roomName || ''}',${doctor.career},${doctor.officeId},${doctor.roomId})">
                            编辑
                            </button>
                            <button class="cancel-btn" onclick="deleteDoctor(${doctor.id})">删除</button>
                        </td>
                    `;
                    tbody.appendChild(row);
                });

                // 更新分页控件
                renderPagination('doctor', data.data.total, data.data.size, page, function(targetPage) {
                    loadDoctorData(targetPage);
                });
            }
        })
        .catch(error => console.error('Error:', error));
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

// 搜索医生
function searchDoctor() {
    loadDoctorData(1);
    // 清空搜索框
    document.getElementById('doctor-search').value = '';
    document.getElementById('doctor-begin-time').value = '';
    document.getElementById('doctor-end-time').value = '';
}

// 显示新增医生Modal
function showAddDoctorModal() {
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modal-body');

    modalBody.innerHTML = `
        <h2>新增医生</h2>
        <form class="modal-form doctor-form" id="add-doctor-form" enctype="multipart/form-data">
            <div class="form-group">
                <label for="doctor-account">账号 (10位):</label>
                <input type="text" id="doctor-account" name="account" required>
            </div>
            <div class="form-group">
                <label for="doctor-password">密码:</label>
                <input type="password" id="doctor-password" name="password" value="123456" required>
            </div>
            <div class="form-group">
                <label for="doctor-name">姓名:</label>
                <input type="text" id="doctor-name" name="name" required>
            </div>
            <div class="form-group">
                <label for="doctor-gender">性别:</label>
                <select id="doctor-gender" name="gender" required>
                    <option value="0">男</option>
                    <option value="1">女</option>
                </select>
            </div>
            <div class="form-group">
                <label for="doctor-age">年龄:</label>
                <input type="number" id="doctor-age" name="age" required>
            </div>
            <div class="form-group">
                <label for="doctor-office">科室:</label>
                <select id="doctor-office" name="officeId" aria-label="科室" required>
                <option value="">请选择科室</option>
                </select>
            </div>
            <div class="form-group">
                <label for="doctor-room">诊室:</label>
                <select id="doctor-room" name="roomId" aria-label="诊室" required>
                <option value="">请选择诊室</option>
                </select>
            </div>
            <div class="form-group">
                <label for="doctor-career">职称:</label>
                <select id="doctor-career" name="career" required>
                <option value="1">医士/医师</option>
                <option value="2">主治医师</option>
                <option value="3">副主任医师</option>
                <option value="4">主任医师</option>
                </select>
            </div>
            <div class="form-group">
                <label for="doctor-description">描述:</label>
                <textarea id="doctor-description" name="description"></textarea>
            </div>
            <div class="form-group">
                <label for="doctor-magic">照片:</label>
                <input type="file" name="magic" id="doctor-magic">
            </div>
            <button type="submit">添加</button>
        </form>
    `;

    // 绑定表单提交事件
    document.getElementById('add-doctor-form').addEventListener('submit', function (e) {
        e.preventDefault();
        addDoctor();
    });

    // 为科室和诊室选择框绑定focus事件
    const doctorOfficeSelect = document.getElementById('doctor-office');
    const doctorRoomSelect = document.getElementById('doctor-room');

    doctorOfficeSelect.addEventListener('focus', function () {
        if (this.children.length <= 1) { // 只有默认选项时才生成选项列表
            generateOfficeOptions(this.id);
        }
    });

    // 当科室改变时，更新诊室选项
    doctorOfficeSelect.addEventListener('change', function () {
        // 确保在科室改变时加载所有诊室数据
        if (!rooms || rooms.length === 0) {
            fetch(`${contextPath}/admin/room?page=1&size=1000`)
                .then(response => response.json())
                .then(data => {
                    if (data.code === 200) {
                        rooms = data.data.data;
                        generateRoomOptions(doctorRoomSelect.id, this.value);
                    }
                })
                .catch(error => console.error('Error:', error));
        } else {
            generateRoomOptions(doctorRoomSelect.id, this.value);
        }
    });

    // 为诊室下拉框绑定focus事件
    doctorRoomSelect.addEventListener('focus', function () {
        // 如果科室已选择，则生成诊室选项
        if (doctorOfficeSelect.value) {
            // 确保在诊室下拉框focus时加载所有诊室数据
            if (!rooms || rooms.length === 0) {
                fetch(`${contextPath}/admin/room?page=1&size=1000`)
                    .then(response => response.json())
                    .then(data => {
                        if (data.code === 200) {
                            rooms = data.data.data;
                            generateRoomOptions(this.id, doctorOfficeSelect.value);
                        }
                    })
                    .catch(error => console.error('Error:', error));
            } else {
                generateRoomOptions(this.id, doctorOfficeSelect.value);
            }
        } else if (this.children.length <= 1) {
            // 如果没有选择科室，但也没有选项，则生成所有诊室选项
            // 确保在诊室下拉框focus时加载所有诊室数据
            if (!rooms || rooms.length === 0) {
                fetch(`${contextPath}/admin/room?page=1&size=1000`)
                    .then(response => response.json())
                    .then(data => {
                        if (data.code === 200) {
                            rooms = data.data.data;
                            generateRoomOptions(this.id);
                        }
                    })
                    .catch(error => console.error('Error:', error));
            } else {
                generateRoomOptions(this.id);
            }
        }
    });

    modal.style.display = 'block';
}

// 添加医生
function addDoctor() {
    const form = document.getElementById('add-doctor-form');
    const formData = new FormData(form);

    // 打印调试信息
    console.log('FormData contents:');
    for (let pair of formData.entries()) {
        console.log(pair[0] + ': ' + pair[1]);
    }

    // 验证必填字段
    if (!formData.get('account') || !formData.get('password') || !formData.get('name') ||
        !formData.get('gender') || !formData.get('age') || !formData.get('officeId') ||
        !formData.get('roomId') || !formData.get('career')) {
        alert('请填写所有必填字段');
        return;
    }

    // 手动构建参数对象以确保正确传递
    const requestData = new FormData();
    requestData.append('account', formData.get('account'));
    requestData.append('password', formData.get('password'));
    requestData.append('name', formData.get('name'));
    requestData.append('gender', formData.get('gender'));
    requestData.append('age', formData.get('age'));
    requestData.append('officeId', formData.get('officeId'));
    requestData.append('roomId', formData.get('roomId'));
    requestData.append('career', formData.get('career'));

    const description = formData.get('description');
    if (description) {
        requestData.append('description', description);
    }

    const magic = formData.get('magic');
    if (magic && magic.size > 0) {
        requestData.append('magic', magic);
    }

    fetch(`${contextPath}/admin/doctor`, {
        method: 'POST',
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
                alert('医生添加成功');
                document.getElementById('modal').style.display = 'none';
                loadDoctorData();
            } else {
                alert('医生添加失败: ' + data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('医生添加失败: ' + error.message);
        });
}

// 显示编辑医生Modal
function showEditDoctorModal(id, name, officeName, roomName, career, officeId, roomId) {
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modal-body');

    modalBody.innerHTML = `
    <h2>编辑医生信息</h2>
        <form class="modal-form doctor-form" id="edit-doctor-form">
            <input type="hidden" id="edit-doctor-id" name="id" value="${id}">
            <div class="form-group">
                <label for="edit-doctor-name">医生名称:</label>
                <input type="text" id="edit-doctor-name" name="name" placeholder="${name}" required>
            </div>
            <div class="form-group">
                <label for="edit-doctor-officeName">科室名称:</label>
                <select id="edit-doctor-officeName" name="officeId" aria-label="科室名称" required>
                <option value="${officeId}">${officeName}</option>
                </select>
            </div>
            <div class="form-group">
                <label for="edit-doctor-roomName">诊室名称:</label>
                <select id="edit-doctor-roomName" name="roomId" aria-label="诊室名称" required>
                <option value="${roomId}">${roomName}</option>
                </select>
            </div>
            <div class="form-group">
                <label for="edit-doctor-career">职称:</label>
                <select id="edit-doctor-career" name="career">
                <option value="${career}">${getCareer(career)}</option>
                <option value="1">医士/医师</option>
                <option value="2">主治医师</option>
                <option value="3">副主任医师</option>
                <option value="4">主任医师</option>
                </select>
            </div>
            <button type="submit">保存</button>
        </form>
    `;

    document.getElementById('edit-doctor-form').addEventListener('submit', function (e) {
        e.preventDefault();
        updateDoctor();
    });

    // 为科室和诊室选择框绑定focus事件
    const editDoctorOfficeSelect = document.getElementById('edit-doctor-officeName');
    const editDoctorRoomSelect = document.getElementById('edit-doctor-roomName');

    editDoctorOfficeSelect.addEventListener('focus', function () {
        if (this.children.length <= 1) { // 只有默认选项时才生成选项列表
            generateOfficeOptions(this.id);
        }
    });

    // 当科室改变时，更新诊室选项
    editDoctorOfficeSelect.addEventListener('change', function () {
        // 确保在科室改变时加载所有诊室数据
        if (!rooms || rooms.length === 0) {
            fetch(`${contextPath}/admin/room?page=1&size=1000`)
                .then(response => response.json())
                .then(data => {
                    if (data.code === 200) {
                        rooms = data.data.data;
                        generateRoomOptions(editDoctorRoomSelect.id, this.value);
                    }
                })
                .catch(error => console.error('Error:', error));
        } else {
            generateRoomOptions(editDoctorRoomSelect.id, this.value);
        }
    });

    // 为诊室下拉框绑定focus事件
    editDoctorRoomSelect.addEventListener('focus', function () {
        // 如果科室已选择，则生成诊室选项
        if (editDoctorOfficeSelect.value) {
            // 确保在诊室下拉框focus时加载所有诊室数据
            if (!rooms || rooms.length === 0) {
                fetch(`${contextPath}/admin/room?page=1&size=1000`)
                    .then(response => response.json())
                    .then(data => {
                        if (data.code === 200) {
                            rooms = data.data.data;
                            generateRoomOptions(this.id, editDoctorOfficeSelect.value);
                        }
                    })
                    .catch(error => console.error('Error:', error));
            } else {
                generateRoomOptions(this.id, editDoctorOfficeSelect.value);
            }
        } else if (this.children.length <= 1) {
            // 如果没有选择科室，但也没有选项，则生成所有诊室选项
            // 确保在诊室下拉框focus时加载所有诊室数据
            if (!rooms || rooms.length === 0) {
                fetch(`${contextPath}/admin/room?page=1&size=1000`)
                    .then(response => response.json())
                    .then(data => {
                        if (data.code === 200) {
                            rooms = data.data.data;
                            generateRoomOptions(this.id);
                        }
                    })
                    .catch(error => console.error('Error:', error));
            } else {
                generateRoomOptions(this.id);
            }
        }
    });

    modal.style.display = 'block';
}

// 更新医生
function updateDoctor() {
    const form = document.getElementById('edit-doctor-form');
    const formData = new FormData(form);

    fetch(`${contextPath}/admin/doctor`, {
        method: 'PUT',
        body: formData
    })
        .then(response => {
            // 检查响应是否为JSON格式
            const contentType = response.headers.get('content-type');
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
                alert('医生修改成功');
                document.getElementById('modal').style.display = 'none';
                loadDoctorData();
            } else {
                alert('医生修改失败: ' + data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('医生修改失败: ' + error.message);
        });
}

// 删除医生
function deleteDoctor(id) {
    if (!confirm('确定要删除这个医生吗？')) {
        return;
    }

    const adminId = 1; // 这里应该从会话中获取实际的管理员ID

    fetch(`${contextPath}/admin/doctor/${id}?adminId=${adminId}`, {
        method: 'DELETE'
    })
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                alert('医生删除成功');
                loadDoctorData();
            } else {
                alert('医生删除失败: ' + data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('医生删除失败');
        });
}

// 加载排班数据
function loadWorktimeData(page = 1) {
    currentPage.worktime = page;
    const doctorName = document.getElementById('worktime-doctor-id').value;
    const beginTime = document.getElementById('worktime-begin-time').value;
    const endTime = document.getElementById('worktime-end-time').value;

    let url = `${contextPath}/admin/worktime?page=${page}&size=10`;
    if (doctorName) {
        url += `&doctorName=${encodeURIComponent(doctorName)}`;
    }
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
                const worktimes = data.data.data;
                const tbody = document.querySelector('#worktime-table tbody');
                tbody.innerHTML = '';

                worktimes.forEach(worktime => {
                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td>${worktime.id}</td>
                        <td>${worktime.doctorName}</td>
                        <td>${worktime.startWorktime}</td>
                        <td>${worktime.endWorktime}</td>
                        <td>${worktime.patientNum}</td>
                        <td>${worktime.fee}</td>
                        <td>${worktime.createTime}</td>
                        <td>${worktime.updateTime}</td>
                        <td>
                            <button class="cancel-btn" onclick="deleteWorktime(${worktime.id})">删除</button>
                        </td>
                    `;
                    tbody.appendChild(row);
                });

                // 更新分页控件
                renderPagination('worktime', data.data.total, data.data.size, page, function(targetPage) {
                    loadWorktimeData(targetPage);
                });
            }
        })
        .catch(error => console.error('Error:', error));
}

// 搜索排班
function searchWorktime() {
    loadWorktimeData(1);
    // 清空搜索框
    document.getElementById('worktime-doctor-id').value = '';
    document.getElementById('worktime-begin-time').value = '';
    document.getElementById('worktime-end-time').value = '';
}


// 显示新增排班Modal
function showAddWorktimeModal() {
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modal-body');

    modalBody.innerHTML = `
        <h2>新增医生排班</h2>
        <form class="modal-form" id="add-worktime-form">
            <div class="form-group">
                <label for="worktime-doctor-id">医生名称:</label>
                <input type="text" id="worktime-doctor-name" name="doctorName" required>
                <div id="doctor-suggestions" class="suggestions"></div>
            </div>
            <div class="form-group">
                <label for="worktime-work-date">工作时间:</label>
                <input type="datetime-local" id="worktime-work-date" name="startDate" required>
                <input type="datetime-local" id="worktime-work-date" name="endDate" required>
            </div>
            <div class="form-group">
                <label for="worktime-fee">挂号费用:</label>
                <input type="number" id="worktime-fee" name="fee" step="0.01" required>
            </div>
            <div class="form-group">
                <label for="worktime-patient-num">患者数量:</label>
                <input type="number" id="worktime-patient-num" name="patientNum" value="20" required>
            </div>
            <button type="submit">添加</button>
        </form>
    `;

    // 绑定表单提交事件
    document.getElementById('add-worktime-form').addEventListener('submit', function (e) {
        e.preventDefault();
        addWorktime();
    });

    // 添加医生姓名输入事件监听
    const doctorNameInput = document.getElementById('worktime-doctor-name');
    const suggestionsBox = document.getElementById('doctor-suggestions');
    let selectedSuggestionIndex = -1;

    doctorNameInput.addEventListener('input', function () {
        const input = this.value.toLowerCase();
        selectedSuggestionIndex = -1;
        suggestionsBox.innerHTML = '';

        if (input) {
            const matchedDoctors = doctors.filter(doctor =>
                doctor.name.toLowerCase().includes(input)
            );

            if (matchedDoctors.length > 0) {
                matchedDoctors.forEach((doctor, index) => {
                    const suggestionItem = document.createElement('div');
                    suggestionItem.classList.add('suggestion-item');
                    suggestionItem.textContent = doctor.name;
                    suggestionItem.dataset.index = index;
                    suggestionItem.dataset.doctorId = doctor.id;

                    suggestionItem.addEventListener('click', function () {
                        doctorNameInput.value = doctor.name;
                        suggestionsBox.innerHTML = '';
                        // 可以在这里添加其他需要设置的字段
                    });

                    suggestionsBox.appendChild(suggestionItem);
                });
                suggestionsBox.style.display = 'block';
            } else {
                suggestionsBox.style.display = 'none';
            }
        } else {
            suggestionsBox.style.display = 'none';
        }
    });

    doctorNameInput.addEventListener('keydown', function (e) {
        const suggestions = suggestionsBox.querySelectorAll('.suggestion-item');

        if (suggestions.length === 0) return;

        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault();
                selectedSuggestionIndex = (selectedSuggestionIndex + 1) % suggestions.length;
                updateSuggestionSelection(suggestions, selectedSuggestionIndex);
                break;
            case 'ArrowUp':
                e.preventDefault();
                selectedSuggestionIndex = (selectedSuggestionIndex - 1 + suggestions.length) % suggestions.length;
                updateSuggestionSelection(suggestions, selectedSuggestionIndex);
                break;
            case 'Enter':
                e.preventDefault();
                if (selectedSuggestionIndex >= 0 && selectedSuggestionIndex < suggestions.length) {
                    const selectedSuggestion = suggestions[selectedSuggestionIndex];
                    doctorNameInput.value = selectedSuggestion.textContent;
                    suggestionsBox.innerHTML = '';
                    selectedSuggestionIndex = -1;
                }
                break;
            case 'Escape':
                suggestionsBox.innerHTML = '';
                selectedSuggestionIndex = -1;
                break;
        }
    });

    // 点击其他地方隐藏建议框
    document.addEventListener('click', function (e) {
        if (e.target !== doctorNameInput && e.target !== suggestionsBox) {
            suggestionsBox.innerHTML = '';
            selectedSuggestionIndex = -1;
        }
    });

    modal.style.display = 'block';
}

// 更新选中建议项的样式
function updateSuggestionSelection(suggestions, selectedIndex) {
    suggestions.forEach((suggestion, index) => {
        if (index === selectedIndex) {
            suggestion.classList.add('selected');
        } else {
            suggestion.classList.remove('selected');
        }
    });
}

// 添加排班
function addWorktime() {
    const form = document.getElementById('add-worktime-form');
    const formData = new FormData(form);

    const worktime = {
        doctorName: formData.get('doctorName'),
        startWorktime: formData.get('startDate'),
        endWorktime: formData.get('endDate'),
        fee: formData.get('fee'),
        patientNum: formData.get('patientNum')
    };

    fetch(`${contextPath}/admin/worktime`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(worktime)
    })
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                alert('排班添加成功');
                document.getElementById('modal').style.display = 'none';
                loadWorktimeData();
            } else {
                alert('排班添加失败: ' + data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('排班添加失败');
        });
}

// 删除排班
function deleteWorktime(id) {
    if (!confirm('确定要删除这个排班吗？')) {
        return;
    }

    const adminId = 1; // 这里应该从会话中获取实际的管理员ID

    fetch(`${contextPath}/admin/worktime/${id}`, {
        method: 'DELETE'
    })
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                alert('排班删除成功');
                loadWorktimeData();
            } else {
                alert('排班删除失败: ' + data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('排班删除失败');
        });
}

// 加载申请数据
function loadApplyData(page = 1) {
    currentPage.apply = page;
    const doctorId = document.getElementById('apply-doctor-id').value;
    const beginTime = document.getElementById('apply-begin-time').value;
    const endTime = document.getElementById('apply-end-time').value;

    let url = `${contextPath}/admin/apply/pending?page=${page}&size=10`;
    if (doctorId) {
        url += `&doctorId=${encodeURIComponent(doctorId)}`;
    }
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
                const applies = data.data.data;
                const tbody = document.querySelector('#apply-table tbody');
                tbody.innerHTML = '';

                applies.forEach(apply => {
                    const row = document.createElement('tr');
                    // 优化时间范围显示，添加HTML转义防止XSS，并提供默认值
                    const startWorktime = apply.startWorkTime ? escapeHtml(apply.startWorkTime) : '';
                    const endWorktime = apply.endWorkTime ? escapeHtml(apply.endWorkTime) : '';
                    row.innerHTML = `
                        <td>${escapeHtml(apply.id)}</td>
                        <td>${escapeHtml(apply.doctorName)}</td>
                        <td>${startWorktime}~${endWorktime}</td>
                        <td>${escapeHtml(apply.reason)}</td>
                        <td>${apply.state === 0 ? '已拒绝' : apply.state === 1 ? '已通过' : '等待处理'}</td>
                        <td>
                            ${apply.state === 2 ? `<button class="choose-btn" onclick="approveApply(${apply.id})">通过</button>` : ''}
                        </td>
                    `;
                    tbody.appendChild(row);
                });

                // 更新分页控件
                renderPagination('apply', data.data.total, data.data.size, page, function(targetPage) {
                    loadApplyData(targetPage);
                });
            }
        })
        .catch(error => console.error('Error:', error));
}

// 搜索申请
function searchApply() {
    loadApplyData(1);
}

// 通过申请
function approveApply(id) {

    const apply = {
        id: id,
        state: 1
    };

    fetch(`${contextPath}/admin/apply`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(apply)
    })
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                alert('申请处理成功');
                loadApplyData();
            } else {
                alert('申请处理失败: ' + data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('申请处理失败');
        });
}

// 加载患者数据
function loadPatientData(page = 1) {
    currentPage.patient = page;
    const searchName = document.getElementById('patient-search').value;
    const beginTime = document.getElementById('patient-begin-time').value;
    const endTime = document.getElementById('patient-end-time').value;

    let url = `${contextPath}/admin/patient?name=${encodeURIComponent(searchName)}&page=${page}&size=10`;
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
                const patients = data.data.data;
                const tbody = document.querySelector('#patient-table tbody');
                tbody.innerHTML = '';
                patients.forEach(patient => {
                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td>${patient.id}</td>
                        <td>${patient.account}</td>
                        <td>${patient.name}</td>
                        <td>${patient.gender === 0 ? '男' : '女'}</td>
                        <td>${patient.age}</td>
                        <td>${patient.phone}</td>
                        <td>${patient.email}</td>
                        <td>${patient.createTime}</td>
                        <td>${patient.updateTime}</td>
                    `;
                    tbody.appendChild(row);
                });

                // 更新分页控件
                renderPagination('patient', data.data.total, data.data.size, page, function(targetPage) {
                    loadPatientData(targetPage);
                });
            }
        })
        .catch(error => console.error('Error:', error));
}

// 搜索患者
function searchPatient() {
    loadPatientData(1);
}

//加载药品数据
function loadMedicineData(page = 1) {
    currentPage.medicine = page;
    const searchName = document.getElementById('medicine-search').value;
    let url = `${contextPath}/admin/medicine?page=${page}&size=10`;
    if (searchName) {
        url += `&name=${encodeURIComponent(searchName)}`;
    }
    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                const medicines = data.data.data;
                const tbody = document.querySelector('#medicine-table tbody');
                tbody.innerHTML = '';

                medicines.forEach(medicine => {
                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td>${medicine.id}</td>
                        <td>${medicine.medicineName}</td>
                        <td>${medicine.price}</td>
                        <td>${medicine.description}</td>
                        <td>
                        <button class="choose-btn" onclick="showUpdateMedicine(${medicine.id},'${medicine.medicineName}','${medicine.price}','${medicine.description}')">编辑</button>
                        <button class="cancel-btn" onclick="deleteMedicine(${medicine.id})">删除</button> 
                        </td>
                    `;
                    tbody.appendChild(row);
                });

                // 更新分页控件
                renderPagination('medicine', data.data.total, data.data.size, page, function(targetPage) {
                    loadMedicineData(targetPage);
                });
            }
        })
        .catch(error => console.error('Error:', error));
}

function showUpdateMedicine(id,name, price, description) {
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modal-body');

    modalBody.innerHTML = `
        <h2>编辑药品</h2>
        <form class="modal-form" id="edit-medicine-form">
            <input type="hidden" id="edit-medicine-id" name="id" value="${id}">
            <div class="form-group">
                <label for="medicine-name">药品名称:</label>
                <input type="text" id="medicine-name" name="name" value="${name}" required>
            </div>
            <div class="form-group">
                <label for="medicine-price">药品价格:</label>
                <input type="number" id="medicine-price" name="price" value="${price}" required>
            </div>
            <div class="form-group">
                <label for="room-doctor-num">药品描述:</label>
                <textarea id="medicine-description" name="description">${description}</textarea>
            </div>
            <button type="submit">保存</button>
        </form>
    `;

    // 绑定表单提交事件
    document.getElementById('edit-medicine-form').addEventListener('submit', function (e) {
        e.preventDefault();
        updateMedicine();
    });

    modal.style.display = 'block';
}

function updateMedicine() {
    const form = document.getElementById('edit-medicine-form');
    const formData = new FormData(form);

    const medicine = {
        id: formData.get('id'),
        medicineName: formData.get('name'),
        price: formData.get('price'),
        description: formData.get('description')
    };

    fetch(`${contextPath}/admin/medicine`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(medicine)
    })
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                alert('药品更新成功');
                document.getElementById('modal').style.display = 'none';
                loadMedicineData();
            } else {
                alert('药品更新失败: ' + data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('药品更新失败');
        });
}

// 搜索药品
function searchMedicine() {
    loadMedicineData(1);
    document.getElementById('medicine-search').value = '';
}

//新增药品
function addMedicine() {
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modal-body');
    modalBody.innerHTML = `
    <h2>新增药品</h2>
        <form class="modal-form" id="add-medicine-form">
            <div class="form-group">
                <label for="medicine-name">药品名称:</label>
                <input type="text" id="medicine-name" name="name" required>
            </div>
            <div class="form-group">
                <label for="medicine-price">药品价格:</label>
                <input type="number" id="medicine-price" name="price" value="0" required>
            </div>
            <div class="form-group">
                <label for="room-doctor-num">药品描述:</label>
                <textarea id="medicine-description" name="description"></textarea>
            </div>
            <button type="submit">添加</button>
        </form>`;
    document.getElementById('add-medicine-form').addEventListener('submit', function (event) {
        event.preventDefault();
        insertMedicine();
    });
    modal.style.display = 'block';
}

function insertMedicine() {
    const form = document.getElementById('add-medicine-form');
    const formData = new FormData(form);
    const medicine = {
        medicineName: formData.get('name'),
        price: formData.get('price'),
        description: formData.get('description')
    };

    fetch(`${contextPath}/admin/medicine`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(medicine)
    })
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                alert('药品添加成功');
                document.getElementById('modal').style.display = 'none';
                loadMedicineData();
            } else {
                alert('药品添加失败: ' + data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('药品添加失败');
        });
}

function deleteMedicine(id) {
    if (!confirm('确定要删除这个药品吗？')) {
        return;
    }
    fetch(`${contextPath}/admin/medicine/${id}`, {
        method: 'DELETE'
    })
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                alert('药品删除成功');
                loadMedicineData();
            } else {
                alert('药品删除失败: ' + data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('药品删除失败');
        });
}

//加载项目数据
function loadProjectData(page = 1) {
    currentPage.project = page;
    const searchName = document.getElementById('project-search').value;
    let url = `${contextPath}/admin/project?page=${page}&size=10`;
    if (searchName) {
        url += `&name=${encodeURIComponent(searchName)}`;
    }
    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                const projects = data.data.data;
                const tbody = document.querySelector('#project-table tbody');
                tbody.innerHTML = '';

                projects.forEach(project => {
                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td>${project.id}</td>
                        <td>${project.projectName}</td>
                        <td>${project.price}</td>
                        <td>${project.description}</td>
                        <td>
                        <button class="choose-btn" onclick="showUpdateProject(${project.id},'${project.projectName}','${project.price}','${project.description}')">编辑</button>
                        <button class="cancel-btn" onclick="deleteProject(${project.id})">删除</button> 
                        </td>
                    `;
                    tbody.appendChild(row);
                });

                // 更新分页控件
                renderPagination('project', data.data.total, data.data.size, page, function(targetPage) {
                    loadProjectData(targetPage);
                });
            }
        })
        .catch(error => console.error('Error:', error));
}

function showUpdateProject(id,name, price, description) {
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modal-body');

    modalBody.innerHTML = `
        <h2>编辑项目</h2>
        <form class="modal-form" id="edit-project-form">
            <input type="hidden" id="edit-project-id" name="id" value="${id}">
            <div class="form-group">
                <label for="project-name">项目名称:</label>
                <input type="text" id="project-name" name="name" value="${name}" required>
            </div>
            <div class="form-group">
                <label for="project-price">项目价格:</label>
                <input type="number" id="project-price" name="price" value="${price}" required>
            </div>
            <div class="form-group">
                <label for="room-doctor-num">项目描述:</label>
                <textarea id="project-description" name="description">${description}</textarea>
            </div>
            <button type="submit">保存</button>
        </form>
    `;

    // 绑定表单提交事件
    document.getElementById('edit-project-form').addEventListener('submit', function (e) {
        e.preventDefault();
        updateProject();
    });

    modal.style.display = 'block';
}

function updateProject() {
    const form = document.getElementById('edit-project-form');
    const formData = new FormData(form);

    const project = {
        id: formData.get('id'),
        projectName: formData.get('name'),
        price: formData.get('price'),
        description: formData.get('description')
    };

    fetch(`${contextPath}/admin/project`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(project)
    })
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                alert('项目更新成功');
                document.getElementById('modal').style.display = 'none';
                loadProjectData();
            } else {
                alert('项目更新失败: ' + data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('项目更新失败');
        });
}

// 搜索项目
function searchProject() {
    loadProjectData(1);
    document.getElementById('project-search').value = '';
}

//新增项目
function addProject() {
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modal-body');
    modalBody.innerHTML = `
    <h2>新增项目</h2>
        <form class="modal-form" id="add-project-form">
            <div class="form-group">
                <label for="project-name">项目名称:</label>
                <input type="text" id="project-name" name="name" required>
            </div>
            <div class="form-group">
                <label for="project-price">项目价格:</label>
                <input type="number" id="project-price" name="price" value="0" required>
            </div>
            <div class="form-group">
                <label for="room-doctor-num">项目描述:</label>
                <textarea id="project-description" name="description"></textarea>
            </div>
            <button type="submit">添加</button>
        </form>`;
    document.getElementById('add-project-form').addEventListener('submit', function (event) {
        event.preventDefault();
        insertProject();
    });
    modal.style.display = 'block';
}

function insertProject() {
    const form = document.getElementById('add-project-form');
    const formData = new FormData(form);
    const project = {
        projectName: formData.get('name'),
        price: formData.get('price'),
        description: formData.get('description')
    };

    fetch(`${contextPath}/admin/project`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(project)
    })
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                alert('项目添加成功');
                document.getElementById('modal').style.display = 'none';
                loadProjectData();
            } else {
                alert('项目添加失败: ' + data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('项目添加失败');
        });
}

function deleteProject(id) {
    if (!confirm('确定要删除这个项目吗？')) {
        return;
    }
    fetch(`${contextPath}/admin/project/${id}`, {
        method: 'DELETE'
    })
        .then(response => response.json())
        .then(data => {
            if (data.code === 200) {
                alert('项目删除成功');
                loadProjectData();
            } else {
                alert('项目删除失败: ' + data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('项目删除失败');
        });
}

// 渲染分页控件
function renderPagination(type, total, size, current, callback) {
    // 确保 total 和 size 是有效数字
    const totalNum = parseInt(total) || 0;
    const pageSize = parseInt(size) || 10;
    const totalPages = Math.ceil(totalNum / pageSize);
    const pagination = document.getElementById(`${type}-pagination`);
    
    // 总是清空并重新渲染分页控件
    pagination.innerHTML = '';

    // 如果只有一页，则仍然显示分页控件，但只显示第一页
    if (totalPages <= 1) {
        const callbackName = 'paginationCallback_' + type;
        window[callbackName] = callback;
        pagination.innerHTML = `<button class="active">1</button>`;
        return;
    }

    // 为匿名函数创建一个唯一的名称
    const callbackName = 'paginationCallback_' + type;
    // 将回调函数存储到全局作用域，以便在HTML中调用
    window[callbackName] = callback;

    let html = '';

    // 上一页
    if (current > 1) {
        html += `<button onclick="${callbackName}(${current - 1})">上一页</button>`;
    }

    // 页码
    // 只显示当前页前后各3页，以及第一页和最后一页
    const startPage = Math.max(1, current - 3);
    const endPage = Math.min(totalPages, current + 3);
    
    if (startPage > 1) {
        html += `<button onclick="${callbackName}(1)">1</button>`;
        if (startPage > 2) {
            html += `<span>...</span>`;
        }
    }
    
    for (let i = startPage; i <= endPage; i++) {
        if (i === current) {
            html += `<button class="active">${i}</button>`;
        } else {
            html += `<button onclick="${callbackName}(${i})">${i}</button>`;
        }
    }
    
    if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
            html += `<span>...</span>`;
        }
        html += `<button onclick="${callbackName}(${totalPages})">${totalPages}</button>`;
    }

    // 下一页
    if (current < totalPages) {
        html += `<button onclick="${callbackName}(${current + 1})">下一页</button>`;
    }

    pagination.innerHTML = html;
}

// 添加CSS样式到页面
function addStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .suggestions {
            position: absolute;
            border: 1px solid #ccc;
            border-top: none;
            z-index: 1000;
            background: white;
            max-height: 200px;
            overflow-y: auto;
            width: calc(100% - 20px);
            display: none;
        }
        
        .suggestion-item {
            padding: 10px;
            cursor: pointer;
        }
        
        .suggestion-item:hover,
        .suggestion-item.selected {
            background-color: #f0f0f0;
        }
    `;
    document.head.appendChild(style);
}

// 在页面加载完成后添加样式
document.addEventListener('DOMContentLoaded', function () {
    addStyles();
    // 初始化侧边栏点击事件
    initSidebar();

    // 初始化控制台数据
    loadDashboardData();

    // 初始化Modal关闭事件
    initModal();

    // 默认加载控制台页面数据
    loadOfficeData();
    loadRoomData();
    loadDoctorData();
    loadWorktimeData();
    loadApplyData();
    loadPatientData();
    loadMedicineData();
    loadProjectData();
});

// 添加HTML转义函数，防止XSS攻击
function escapeHtml(text) {
    if (typeof text !== 'string') {
        return text;
    }
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, function (m) {
        return map[m];
    });
}