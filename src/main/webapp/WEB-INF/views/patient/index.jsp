<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>医院挂号系统 - 患者面板</title>
    <link rel="stylesheet" href="${pageContext.request.contextPath}/patient/patient.css">
</head>
<body>
    <div class="patient-container">
        <!-- 侧边栏 -->
        <div class="sidebar">
            <div class="sidebar-header">
                <h2>医院挂号系统</h2>
                <p>患者面板</p>
            </div>
            <ul class="sidebar-menu">
                <li class="active" data-target="profile">
                    <span>个人信息</span>
                </li>
                <li data-target="registration">
                    <span>挂号申请</span>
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
                                <label>账号:</label>
                                <span id="patient-account"></span>
                            </div>
                            <div class="info-row">
                                <label>姓名:</label>
                                <span id="patient-name"></span>
                            </div>
                            <div class="info-row">
                                <label>性别:</label>
                                <span id="patient-gender"></span>
                            </div>
                            <div class="info-row">
                                <label>年龄:</label>
                                <span id="patient-age"></span>
                            </div>
                            <div class="info-row">
                                <label>电话:</label>
                                <span id="patient-phone"></span>
                            </div>
                            <div class="info-row">
                                <label>邮箱:</label>
                                <span id="patient-email"></span>
                            </div>
                            <div class="info-row">
                                <label>创建时间:</label>
                                <span id="patient-create-time"></span>
                            </div>
                        </div>
                    </div>
                    <div class="button-group">
                        <button id="edit-profile-btn" class="btn-primary">编辑</button>
                    </div>
                    
                    <!-- 编辑表单 (默认隐藏) -->
                    <div id="edit-profile-form" class="edit-form" style="display: none;">
                        <form id="patient-edit-form">
                            <input type="hidden" id="edit-patient-id">
                            <div class="form-group">
                                <label for="edit-patient-name">姓名:</label>
                                <input type="text" id="edit-patient-name" required>
                            </div>
                            <div class="form-group">
                                <label for="edit-patient-gender">性别:</label>
                                <select id="edit-patient-gender" required>
                                    <option value="0">男</option>
                                    <option value="1">女</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="edit-patient-age">年龄:</label>
                                <input type="number" id="edit-patient-age" min="1" max="120" required>
                            </div>
                            <div class="form-group">
                                <label for="edit-patient-phone">电话:</label>
                                <input type="text" id="edit-patient-phone" required>
                            </div>
                            <div class="form-group">
                                <label for="edit-patient-email">邮箱:</label>
                                <input type="email" id="edit-patient-email" required>
                            </div>
                            <div class="button-group">
                                <button type="submit" class="btn-primary">保存</button>
                                <button type="button" id="cancel-edit-btn" class="btn-secondary">取消</button>
                            </div>
                        </form>
                    </div>
                    
                    <!-- 挂号记录 -->
                    <div class="registration-records">
                        <h3>挂号记录</h3>
                        <div class="table-container">
                            <table id="registration-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>医生姓名</th>
                                        <th>科室</th>
                                        <th>诊室</th>
                                        <th>工作时间</th>
                                        <th>挂号费用</th>
                                        <th>状态</th>
                                        <th>序号</th>
                                        <th>创建时间</th>
                                        <th>操作</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <!-- 挂号记录将通过JS动态加载 -->
                                </tbody>
                            </table>
                            <div id="registration-pagination" class="pagination">
                                <!-- 分页控件 -->
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 挂号申请页面 -->
            <div class="content-section" id="registration">
                <div class="content-header">
                    <h1>挂号申请</h1>
                </div>
                <div class="content-body">
                    <!-- 科室选择 -->
                    <div class="step step-1 active">
                        <h3>选择科室</h3>
                        <div class="search-bar">
                            <input type="text" id="office-search" placeholder="科室名称">
                            <button onclick="searchOffices()">查询</button>
                        </div>
                        <div class="table-container">
                            <table id="office-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>科室名称</th>
                                        <th>科室描述</th>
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
                    
                    <!-- 医生选择 -->
                    <div class="step step-2">
                        <h3>选择医生</h3>
                        <div class="search-bar">
                            <input type="text" id="doctor-name-search" placeholder="医生姓名">
                            <select id="doctor-gender-search">
                                <option value="">性别</option>
                                <option value="0">男</option>
                                <option value="1">女</option>
                            </select>
                            <select id="doctor-career-search">
                                <option value="">职称</option>
                                <option value="1">医师</option>
                                <option value="2">主治医师</option>
                                <option value="3">副主任医师</option>
                                <option value="4">主任医师</option>
                            </select>
                            <button onclick="searchDoctors()">查询</button>
                            <button onclick="backToOffices()">返回科室</button>
                        </div>
                        <div class="table-container">
                            <table id="doctor-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>照片</th>
                                        <th>姓名</th>
                                        <th>性别</th>
                                        <th>年龄</th>
                                        <th>诊室</th>
                                        <th>职称</th>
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
                    
                    <!-- 排班选择 -->
                    <div class="step step-3">
                        <h3>选择排班时间</h3>
                        <div class="search-bar">
                            <input type="datetime-local" id="workday-begin-time" placeholder="开始时间">
                            <input type="datetime-local" id="workday-end-time" placeholder="结束时间">
                            <button onclick="searchWorkdays()">查询</button>
                            <button onclick="backToDoctors()">返回医生</button>
                        </div>
                        <div class="table-container">
                            <table id="workday-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>开始时间</th>
                                        <th>结束时间</th>
                                        <th>剩余号数</th>
                                        <th>挂号费用</th>
                                        <th>操作</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <!-- 排班数据将通过JS动态加载 -->
                                </tbody>
                            </table>
                            <div id="workday-pagination" class="pagination">
                                <!-- 分页控件 -->
                            </div>
                        </div>
                    </div>
                    
                    <!-- 支付页面 -->
                    <div class="step step-4">
                        <h3>支付挂号费</h3>
                        <div class="payment-info">
                            <div class="info-row">
                                <label>医生姓名:</label>
                                <span id="payment-doctor-name"></span>
                            </div>
                            <div class="info-row">
                                <label>科室名称:</label>
                                <span id="payment-office-name"></span>
                            </div>
                            <div class="info-row">
                                <label>工作时间:</label>
                                <span id="payment-workday-time"></span>
                            </div>
                            <div class="info-row">
                                <label>挂号费用:</label>
                                <span id="payment-cost"></span>
                            </div>
                        </div>
                        <div class="button-group">
                            <button id="pay-button" class="btn-primary">微信支付</button>
                            <button onclick="backToWorkdays()" class="btn-secondary">返回</button>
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
    <script>
        // 设置上下文路径，供JavaScript使用
        const contextPath = '${pageContext.request.contextPath}';
    </script>
    <script src="${pageContext.request.contextPath}/patient/patient.js"></script>
</body>
</html>