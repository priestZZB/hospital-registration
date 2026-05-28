<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>医院挂号系统 - 管理员面板</title>
    <link rel="stylesheet" href="${pageContext.request.contextPath}/admin/admin.css">
</head>
<body>
    <div class="admin-container">
        <!-- 侧边栏 -->
        <div class="sidebar">
            <div class="sidebar-header">
                <h2>医院管理系统</h2>
                <p>管理员面板</p>
            </div>
            <ul class="sidebar-menu">
                <li class="active" data-target="dashboard">
                    <span>控制台</span>
                </li>
                <li data-target="office">
                    <span>科室管理</span>
                </li>
                <li data-target="room">
                    <span>诊室管理</span>
                </li>
                <li data-target="doctor">
                    <span>医生信息管理</span>
                </li>
                <li data-target="worktime">
                    <span>医生排班管理</span>
                </li>
                <li data-target="apply">
                    <span>医生申请管理</span>
                </li>
                <li data-target="medicine">
                    <span>药品管理</span>
                </li>
                <li data-target="project">
                    <span>项目管理</span>
                </li>
                <li data-target="patient">
                    <span>患者查询</span>
                </li>
                <li data-target="logout">
                    <span>退出登录</span>
                </li>
            </ul>
        </div>

        <!-- 主内容区域 -->
        <div class="main-content">
            <!-- 控制台页面 -->
            <div class="content-section active" id="dashboard">
                <div class="content-header">
                    <h1>控制台</h1>
                </div>
                <div class="content-body">
                    <div class="stats-container">
                        <div class="stat-card">
                            <h3>科室总数</h3>
                            <p id="office-count">0</p>
                        </div>
                        <div class="stat-card">
                            <h3>诊室总数</h3>
                            <p id="room-count">0</p>
                        </div>
                        <div class="stat-card">
                            <h3>医生总数</h3>
                            <p id="doctor-count">0</p>
                        </div>
                        <div class="stat-card">
                            <h3>待处理申请</h3>
                            <p id="pending-apply-count">0</p>
                        </div>
                    </div>
                    
                    <div class="recent-logs">
                        <h3>近期更改日志</h3>
                        <table id="log-table">
                            <thead>
                                <tr>
                                    <th>操作时间</th>
                                    <th>操作类型</th>
                                    <th>操作详情</th>
                                </tr>
                            </thead>
                            <tbody>
                                <!-- 日志数据将通过JS动态加载 -->
                            </tbody>
                        </table>
                        <div id="log-pagination" class="pagination">
                            <!-- 分页控件 -->
                        </div>
                    </div>
                </div>
            </div>

            <!-- 科室管理页面 -->
            <div class="content-section" id="office">
                <div class="content-header">
                    <h1>科室管理</h1>
                </div>
                <div class="content-body">
                    <div class="search-bar">
                        <input type="text" id="office-search" placeholder="科室名称">
                        <button onclick="searchOffice()">查询</button>
                        <button onclick="showAddOfficeModal()">新增科室</button>
                    </div>
                    <div class="table-container">
                        <table id="office-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>科室名称</th>
                                    <th>医生数量</th>
                                    <th>科室描述</th>
                                    <th>创建时间</th>
                                    <th>更新时间</th>
                                    <th>操作</th>
                                </tr>
                            </thead>
                            <tbody>
                                <!-- 科室数据将通过JS动态加载 -->
                            </tbody>
                        </table>
                        <div id="office-pagination" class="pagination">
                            <!-- 分页控件 -->
                        </div>
                    </div>
                </div>
            </div>

            <!-- 诊室管理页面 -->
            <div class="content-section" id="room">
                <div class="content-header">
                    <h1>诊室管理</h1>
                </div>
                <div class="content-body">
                    <div class="search-bar">
                        <input type="text" id="room-search" placeholder="诊室名称">
                        <button onclick="searchRoom()">查询</button>
                        <button onclick="showAddRoomModal()">新增诊室</button>
                    </div>
                    <div class="table-container">
                        <table id="room-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>诊室名称</th>
                                    <th>所属科室</th>
                                    <th>医生数量</th>
                                    <th>创建时间</th>
                                    <th>更新时间</th>
                                    <th>操作</th>
                                </tr>
                            </thead>
                            <tbody>
                                <!-- 诊室数据将通过JS动态加载 -->
                            </tbody>
                        </table>
                        <div id="room-pagination" class="pagination">
                            <!-- 分页控件 -->
                        </div>
                    </div>
                </div>
            </div>

            <!-- 医生信息管理页面 -->
            <div class="content-section" id="doctor">
                <div class="content-header">
                    <h1>医生信息管理</h1>
                </div>
                <div class="content-body">
                    <div class="search-bar">
                        <input type="text" id="doctor-search" placeholder="医生姓名">
                        <input type="datetime-local" id="doctor-begin-time" placeholder="入职开始时间">
                        <input type="datetime-local" id="doctor-end-time" placeholder="入职结束时间">
                        <button onclick="searchDoctor()">查询</button>
                        <button onclick="showAddDoctorModal()">新增医生</button>
                    </div>
                    <div class="table-container">
                        <table id="doctor-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>账号</th>
                                    <th>姓名</th>
                                    <th>照片</th>
                                    <th>性别</th>
                                    <th>年龄</th>
                                    <th>科室</th>
                                    <th>诊室</th>
                                    <th>职称</th>
                                    <th>入职时间</th>
                                    <th>更新时间</th>
                                    <th>操作</th>
                                </tr>
                            </thead>
                            <tbody>
                                <!-- 医生数据将通过JS动态加载 -->
                            </tbody>
                        </table>
                        <div id="doctor-pagination" class="pagination">
                            <!-- 分页控件 -->
                        </div>
                    </div>
                </div>
            </div>

            <!-- 医生排班管理页面 -->
            <div class="content-section" id="worktime">
                <div class="content-header">
                    <h1>医生排班管理</h1>
                </div>
                <div class="content-body">
                    <div class="search-bar">
                        <input type="number" id="worktime-doctor-id" placeholder="医生ID">
                        <input type="datetime-local" id="worktime-begin-time" placeholder="工作开始时间">
                        <input type="datetime-local" id="worktime-end-time" placeholder="工作结束时间">
                        <button onclick="searchWorktime()">查询</button>
                        <button onclick="showAddWorktimeModal()">新增排班</button>
                    </div>
                    <div class="table-container">
                        <table id="worktime-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>医生名称</th>
                                    <th>开始时间</th>
                                    <th>结束时间</th>
                                    <th>病人数量</th>
                                    <th>挂号费用</th>
                                    <th>创建时间</th>
                                    <th>更新时间</th>
                                    <th>操作</th>
                                </tr>
                            </thead>
                            <tbody>
                                <!-- 排班数据将通过JS动态加载 -->
                            </tbody>
                        </table>
                        <div id="worktime-pagination" class="pagination">
                            <!-- 分页控件 -->
                        </div>
                    </div>
                </div>
            </div>

            <!-- 医生申请管理页面 -->
            <div class="content-section" id="apply">
                <div class="content-header">
                    <h1>医生申请管理</h1>
                </div>
                <div class="content-body">
                    <div class="search-bar">
                        <input type="number" id="apply-doctor-id" placeholder="医生ID">
                        <input type="datetime-local" id="apply-begin-time" placeholder="申请开始时间">
                        <input type="datetime-local" id="apply-end-time" placeholder="申请结束时间">
                        <button onclick="searchApply()">查询</button>
                    </div>
                    <div class="table-container">
                        <table id="apply-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>医生名称</th>
                                    <th>工作时间</th>
                                    <th>申请理由</th>
                                    <th>状态</th>
                                    <th>操作</th>
                                </tr>
                            </thead>
                            <tbody>
                                <!-- 申请数据将通过JS动态加载 -->
                            </tbody>
                        </table>
                        <div id="apply-pagination" class="pagination">
                            <!-- 分页控件 -->
                        </div>
                    </div>
                </div>
            </div>

            <!-- 患者查询页面 -->
            <div class="content-section" id="patient">
                <div class="content-header">
                    <h1>患者查询</h1>
                </div>
                <div class="content-body">
                    <div class="search-bar">
                        <input type="text" id="patient-search" placeholder="患者姓名">
                        <input type="datetime-local" id="patient-begin-time" placeholder="创建开始时间">
                        <input type="datetime-local" id="patient-end-time" placeholder="创建结束时间">
                        <button onclick="searchPatient()">查询</button>
                    </div>
                    <div class="table-container">
                        <table id="patient-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>账号</th>
                                    <th>姓名</th>
                                    <th>性别</th>
                                    <th>年龄</th>
                                    <th>电话</th>
                                    <th>邮箱</th>
                                    <th>创建时间</th>
                                    <th>更新时间</th>
                                </tr>
                            </thead>
                            <tbody>
                                <!-- 患者数据将通过JS动态加载 -->
                            </tbody>
                        </table>
                        <div id="patient-pagination" class="pagination">
                            <!-- 分页控件 -->
                        </div>
                    </div>
                </div>
            </div>

            <!-- 药品管理页面 -->
            <div class="content-section" id="medicine">
                <div class="content-header">
                    <h1>药品管理</h1>
                </div>
                <div class="content-body">
                    <div class="search-bar">
                        <input type="text" id="medicine-search" placeholder="药品名称">
                        <button onclick="searchMedicine()">查询药品</button>
                        <button onclick="addMedicine()">新增药品</button>
                    </div>
                    <div class="table-container">
                        <table id="medicine-table">
                            <thead>
                            <tr>
                                <th>ID</th>
                                <th>名称</th>
                                <th>价格</th>
                                <th>描述</th>
                                <th>操作</th>
                            </tr>
                            </thead>
                            <tbody>
                            <!-- 患者数据将通过JS动态加载 -->
                            </tbody>
                        </table>
                        <div id="medicine-pagination" class="pagination">
                            <!-- 分页控件 -->
                        </div>
                    </div>
                </div>
            </div>

            <!-- 项目管理页面 -->
            <div class="content-section" id="project">
                <div class="content-header">
                    <h1>项目管理</h1>
                </div>
                <div class="content-body">
                    <div class="search-bar">
                        <input type="text" id="project-search" placeholder="项目名称">
                        <button onclick="searchProject()">查询项目</button>
                        <button onclick="addProject()">新增项目</button>
                    </div>
                    <div class="table-container">
                        <table id="project-table">
                            <thead>
                            <tr>
                                <th>ID</th>
                                <th>名称</th>
                                <th>价格</th>
                                <th>描述</th>
                                <th>操作</th>
                            </tr>
                            </thead>
                            <tbody>
                            <!-- 患者数据将通过JS动态加载 -->
                            </tbody>
                        </table>
                        <div id="project-pagination" class="pagination">
                            <!-- 分页控件 -->
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal对话框 -->
    <div id="modal" class="modal">
        <div class="modal-content">
            <span class="close">&times;</span>
            <div id="modal-body">
                <!-- Modal内容将通过JS动态加载 -->
            </div>
        </div>
    </div>

    <script src="${pageContext.request.contextPath}/admin/admin.js"></script>
</body>
</html>