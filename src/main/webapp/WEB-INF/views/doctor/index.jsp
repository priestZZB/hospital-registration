<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>医院挂号系统 - 医生面板</title>
    <link rel="stylesheet" href="${pageContext.request.contextPath}/doctor/doctor.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css">
</head>
<body>
    <div class="doctor-container">
        <!-- 侧边栏 -->
        <div class="sidebar">
            <div class="sidebar-header">
                <h2>医院挂号系统</h2>
                <p>医生面板</p>
            </div>
            <ul class="sidebar-menu">
                <li class="active" data-target="profile">
                    <span>个人信息</span>
                </li>
                <li data-target="patients">
                    <span>患者信息</span>
                </li>
                <li data-target="workday">
                    <span>工作时间</span>
                </li>
                <li data-target="apply">
                    <span>请假申请</span>
                </li>
                <li data-target="logout">
                    <span>退出登录</span>
                </li>
            </ul>
        </div>

        <!-- 主内容区域 -->
        <div class="main-content">
            <!-- 个人信息页面 -->
            <div class="content-section active" id="profile">
                <div class="content-header">
                    <h1>个人信息</h1>
                </div>
                <div class="content-body">
                    <div class="profile-container">
                        <div class="profile-info">
                            <div class="info-row">
                                <label for="doctor-account">账号:</label>
                                <span id="doctor-account"></span>
                            </div>
                            <div class="info-row">
                                <label for="doctor-name">姓名:</label>
                                <span id="doctor-name"></span>
                            </div>
                            <div class="info-row">
                                <label for="doctor-gender">性别:</label>
                                <span id="doctor-gender"></span>
                            </div>
                            <div class="info-row">
                                <label for="doctor-age">年龄:</label>
                                <span id="doctor-age"></span>
                            </div>
                            <div class="info-row">
                                <label for="doctor-office">科室:</label>
                                <span id="doctor-office"></span>
                            </div>
                            <div class="info-row">
                                <label for="doctor-room">诊室:</label>
                                <span id="doctor-room"></span>
                            </div>
                            <div class="info-row">
                                <label for="doctor-title">职称:</label>
                                <span id="doctor-title"></span>
                            </div>
                            <div class="info-row">
                                <label for="doctor-hiredate">入职时间:</label>
                                <span id="doctor-hiredate"></span>
                            </div>
                            <div class="info-row">
                                <label for="doctor-detail">描述:</label>
                                <span id="doctor-detail"></span>
                            </div>
                        </div>
                        <div class="profile-photo">
                            <img id="doctor-photo" src="" alt="医生照片">
                        </div>
                    </div>
                    <div class="button-group">
                        <button id="edit-profile-btn" class="btn-primary">编辑</button>
                    </div>
                    
                    <!-- 编辑表单 (默认隐藏) -->
                    <div id="edit-profile-form" class="edit-form" style="display: none;" >
                        <form id="doctor-edit-form" enctype="multipart/form-data">
                            <input type="hidden" id="edit-doctor-id">
                            <div class="form-group">
                                <label for="edit-doctor-name">姓名:</label>
                                <input type="text" id="edit-doctor-name" name="name" required>
                            </div>
                            <div class="form-group">
                                <label for="edit-doctor-gender">性别:</label>
                                <select id="edit-doctor-gender" name="gender" required>
                                    <option value="0">男</option>
                                    <option value="1">女</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="edit-doctor-age">年龄:</label>
                                <input type="number" id="edit-doctor-age" min="1" max="120" name="age" required>
                            </div>
                            <div class="form-group">
                                <label for="edit-doctor-office">科室:</label>
                                <select id="edit-doctor-office" name="officeId" required>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="edit-doctor-room">诊室:</label>
                                <select id="edit-doctor-room" name="roomId" required>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="edit-doctor-title">职称:</label>
                                <select id="edit-doctor-title" name="career" required>
                                    <option value="">请选择职称</option>
                                    <option value="1">医师</option>
                                    <option value="2">主治医师</option>
                                    <option value="3">副主任医师</option>
                                    <option value="4">主任医师</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="edit-doctor-description">描述:</label>
                                <input type="text" id="edit-doctor-description" name="description" required>
                            </div>
                            <div class="form-group">
                                <label for="edit-doctor-photo">照片:</label>
                                <input type="file" id="edit-doctor-photo" name="magic" required>
                            </div>
                            <div class="button-group">
                                <button type="submit" class="btn-primary">保存</button>
                                <button type="button" id="cancel-edit-btn" class="btn-secondary">取消</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            <!-- 患者信息页面 -->
            <div class="content-section" id="patients">
                <div class="content-header">
                    <h1>患者信息</h1>
                </div>
                <div class="content-body">
                    <div class="search-bar">
                        <label for="patient-name-search">患者姓名:</label>
                        <input type="text" id="patient-name-search" placeholder="请输入患者姓名">
                        <label for="workday-id-search">时间:</label>
                        <select id="workday-id-search">
                            <option value="">请输入</option>
                        </select>
                        <button onclick="searchPatients()">查询</button>
                    </div>
                    <div class="table-container">
                        <table id="patients-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>患者姓名</th>
                                    <th>性别</th>
                                    <th>年龄</th>
                                    <th>电话</th>
                                    <th>挂号时间</th>
                                    <th>状态</th>
                                    <th>操作</th>
                                </tr>
                            </thead>
                            <tbody>
                                <!-- 患者数据将通过JS动态加载 -->
                            </tbody>
                        </table>
                        <div id="patients-pagination" class="pagination">
                            <!-- 分页控件 -->
                        </div>
                    </div>
                </div>
            </div>

            <!-- 工作时间页面 -->
            <div class="content-section" id="workday">
                <div class="content-header">
                    <h1>工作时间</h1>
                </div>
                <div class="content-body">
                    <div class="search-bar">
                        <input type="datetime-local" id="workday-begin-time" placeholder="开始时间">
                        <input type="datetime-local" id="workday-end-time" placeholder="结束时间">
                        <button onclick="searchWorkdays()">查询</button>
                    </div>
                    <div class="table-container">
                        <table id="workday-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>开始时间</th>
                                    <th>结束时间</th>
                                    <th>病人数量</th>
                                    <th>挂号费用</th>
                                    <th>创建时间</th>
                                    <th>操作</th>
                                </tr>
                            </thead>
                            <tbody>
                                <!-- 工作时间数据将通过JS动态加载 -->
                            </tbody>
                        </table>
                        <div id="workday-pagination" class="pagination">
                            <!-- 分页控件 -->
                        </div>
                    </div>
                </div>
            </div>

            <!-- 请假申请页面 -->
            <div class="content-section" id="apply">
                <div class="content-header">
                    <h1>请假申请</h1>
                </div>
                <div class="content-body">
                    <div class="search-bar">
                        <button onclick="showLeaveApplyModal()">新增申请</button>
                    </div>
                    <div class="table-container">
                        <table id="apply-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>时间</th>
                                    <th>理由</th>
                                    <th>申请</th>
                                    <th>状态</th>
                                    <th>创建时间</th>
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
        </div>
    </div>

    <!-- 请假申请 Modal -->
    <div id="leave-apply-modal" class="modal">
        <div class="modal-content">
            <span class="close">&times;</span>
            <h2>请假申请</h2>
            <form id="leave-apply-form">
                <input type="hidden" id="apply-doctor-id">
                <div class="form-group">
                    <label for="apply-workday-id">工作时间:</label>
                    <select id="apply-workday-id"></select>
                </div>
                <div class="form-group">
                    <label for="apply-reason">申请理由:</label>
                    <textarea id="apply-reason" required></textarea>
                </div>
                <div class="form-group">
                    <label for="apply-request">申请:</label>
                    <select id="apply-request">
                        <option value="0">停诊</option>
                        <option value="1">出诊</option>
                    </select>
                </div>
                <div class="button-group">
                    <button type="submit" class="btn-primary">提交</button>
                </div>
            </form>
        </div>
    </div>

    <!-- 患者详情 Modal -->
    <div id="patient-detail-modal" class="modal fullscreen-modal">
        <div class="modal-content fullscreen-content">
            <span class="close">&times;</span>
            <h2>患者详情</h2>
            
            <!-- 患者基本信息部分 -->
            <div class="patient-basic-info">
                <h3>基本信息</h3>
                <div class="info-grid">
                    <div class="info-item">
                        <label>账号:</label>
                        <span id="patient-account"></span>
                    </div>
                    <div class="info-item">
                        <label>姓名:</label>
                        <span id="patient-name"></span>
                    </div>
                    <div class="info-item">
                        <label>性别:</label>
                        <span id="patient-gender"></span>
                    </div>
                    <div class="info-item">
                        <label>年龄:</label>
                        <span id="patient-age"></span>
                    </div>
                </div>
            </div>
            
            <!-- 挂号记录部分 -->
            <div class="registration-records">
                <h3>挂号记录</h3>
                <div class="table-container">
                    <table id="records-table">
                        <thead>
                            <tr>
                                <th>医生姓名</th>
                                <th>药品</th>
                                <th>项目</th>
                            </tr>
                        </thead>
                        <tbody id="records-table-body">
                            <!-- 记录将通过JS动态加载 -->
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- 诊断部分 -->
            <div class="button-group">
                <button id="diagnosis" class="btn-primary">诊断</button>
                <button id="finish" class="btn-primary">完成</button>
            </div>
        </div>
    </div>

    <script>
        // 设置上下文路径，供JavaScript使用
        const contextPath = '${pageContext.request.contextPath}';
    </script>
    <script src="${pageContext.request.contextPath}/doctor/doctor.js"></script>
</body>
</html>