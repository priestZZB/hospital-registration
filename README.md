# 医院预约挂号管理系统 (Hospital Registration System)

> 基于 Spring MVC + MyBatis 的传统三层架构 Web 应用，实现完整的在线预约挂号、排班管理、诊断开药闭环。

[![Java](https://img.shields.io/badge/Java-17-blue)](https://www.oracle.com/java/)
[![Spring](https://img.shields.io/badge/Spring-5.3.21-brightgreen)](https://spring.io/)
[![MyBatis](https://img.shields.io/badge/MyBatis-3.5.7-red)](https://mybatis.org/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-orange)](https://www.mysql.com/)
[![License](https://img.shields.io/badge/License-MIT-lightgrey)](LICENSE)

---

## 项目概述

本项目是一个 **医院预约挂号管理系统**，采用经典的 **Spring MVC + MyBatis** 三层架构，覆盖了从患者注册、科室浏览、预约挂号到医生诊断、开药开检查单的完整就医流程。

项目使用 **Maven** 构建并打包为 **WAR** 包，部署于 **Tomcat 9+** 容器，前端为 **JSP + Tailwind CSS**，后端提供 RESTful JSON 接口。

### 适用场景

- 计算机毕设 / 课程设计
- Java Web 开发简历项目
- 医院挂号系统原型 / 教学案例

---

## 核心功能

### 患者端

| 功能 | 说明 |
|------|------|
| 注册登录 | 18 位身份证号作为账号自动识别身份 |
| 浏览科室 | 查看医院所有科室列表 |
| 医生查询 | 按科室查看医生，支持按性别 / 职称筛选 |
| 查看排班 | 查看选定医生的出诊时间与剩余号源 |
| 预约挂号 | 选择时段挂号，生成唯一订单号 |
| 在线支付 | 模拟支付流程，支付后状态更新 |
| 取消挂号 | 未就诊的预约可取消 |
| 个人信息 | 查看 / 修改个人资料 |

### 医生端

| 功能 | 说明 |
|------|------|
| 登录 | 10 位工号自动识别 |
| 个人信息 | 查看 / 修改个人资料、上传照片 |
| 排班查询 | 查看个人出诊安排 |
| 患者列表 | 查看已挂号待就诊的患者 |
| 诊断开药 | 填写诊断结论、开具药品和检查项目 |
| 完成接诊 | 标记患者就诊完成 |
| 请假申请 | 提交停诊 / 出诊申请 |

### 管理端

| 功能 | 说明 |
|------|------|
| 登录 | 4 位账号自动识别管理员身份 |
| 科室管理 | 科室的增删改查，删除时级联处理关联数据 |
| 诊室管理 | 诊室的增删改查，级联处理医生关联 |
| 医生管理 | 医生信息的增删改查，支持照片 FTP 上传 |
| 排班管理 | 为医生添加 / 删除出诊排班 |
| 申请审批 | 审批医生的请假 / 出诊申请 |
| 药品管理 | 药品目录的增删改查 |
| 项目管理 | 检查项目的增删改查 |
| 患者查询 | 查询患者信息与历史记录 |
| 操作日志 | 记录管理员的每一次操作 |

---

## 系统架构

```
+-----------------------------------------------------------+
|                   Presentation Layer                       |
|            JSP + Tailwind CSS + JavaScript                 |
+-----------------------------------------------------------+
|                   Controller Layer                         |
|   HomePageController  |  AdminController                   |
|   DoctorController    |  PatientController                 |
|   ResourceController                                       |
+-----------------------------------------------------------+
|                   Service Layer                            |
|   12 Service 接口 + 12 ServiceImpl 实现                    |
+-----------------------------------------------------------+
|                   DAO Layer (MyBatis)                      |
|   10 Mapper 接口 + 10 XML 映射文件 + PageHelper 分页      |
+-----------------------------------------------------------+
|                   Data Layer                               |
|          MySQL 8.0 + Druid 连接池                          |
|          FTP 服务器 (医生照片存储)                          |
+-----------------------------------------------------------+
```

### 技术栈

| 层次 | 技术 |
|------|------|
| 后端框架 | Spring 5.3.21, Spring MVC 5.3.21 |
| ORM | MyBatis 3.5.7, MyBatis-Spring 2.0.6 |
| 数据库 | MySQL 8.0, Druid 1.2.4 连接池 |
| 分页 | PageHelper 5.3.0 |
| 前端 | JSP, Tailwind CSS, Font Awesome, jQuery |
| JSON | Jackson 2.13.3 |
| 文件上传 | Commons FileUpload, Commons Net (FTP) |
| 日志 | SLF4J + Logback |
| 测试 | JUnit 4/5, Mockito 5 |
| 构建 | Maven (WAR) |
| 部署 | Tomcat 9+ / Servlet 5.0 |
| Lombok | 1.18.30 (简化 POJO) |

---

## 数据表结构

| 表名 | 说明 | 关键字段 |
|------|------|----------|
| `admin` | 管理员 | account(4位), password, name |
| `doctor` | 医生 | account(10位), office_id, room_id, career, magic(照片) |
| `patient` | 患者 | account(18位), phone, email, age, gender |
| `office` | 科室 | office_name, description, doctor_num |
| `room` | 诊室 | office_id, room_name, doctor_num |
| `workday` | 排班 | doctor_id, start_worktime, end_worktime, patient_num(号源), fee |
| `registration_record` | 挂号记录 | patient_id, doctor_id, workday_id, serial_number, state, order_num |
| `apply` | 申请 | doctor_id, workday_id, request(出诊/停诊), state |
| `medicine` | 药品 | medicine_name, price, description |
| `project` | 检查项目 | project_name, price, description |
| `admin_log` | 操作日志 | admin_id, operation, detail |

---

## 核心业务流程

```
患者注册 -> 浏览科室 -> 查看医生 -> 查看排班
    |
预约挂号 (状态: 未支付)
    |
在线支付 (状态: 已支付)
    |
医生接诊 -> 诊断开药/开检查单
    |
完成就诊 (状态: 已完成)
```

---

## 快速开始

### 前置环境

- JDK 17+
- Apache Maven 3.8+
- MySQL 8.0+
- Apache Tomcat 9+ (或 10+)
- (可选) FTP 服务器 (用于医生照片上传)

### 1. 克隆项目

```bash
git clone https://github.com/your-username/hospital-registration.git
cd hospital-registration
```

### 2. 初始化数据库

```bash
mysql -u root -p < hospital-registration.sql
```

### 3. 修改数据库配置

编辑 `src/main/resources/application.properties`：

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/hospital_registration?useUnicode=true&characterEncoding=utf8&serverTimezone=GMT%2B8
spring.datasource.username=root
spring.datasource.password=你的密码
```

### 4. 配置 FTP (可选)

```properties
ftp.server.host=你的FTP服务器地址
ftp.server.port=21
ftp.server.username=ftp用户名
ftp.server.password=ftp密码
```

### 5. 打包部署

```bash
mvn clean package
```

将生成的 `target/hospital-registration-1.0-SNAPSHOT.war` 部署到 Tomcat 的 `webapps` 目录，启动 Tomcat 即可。

### 6. 访问系统

```
http://localhost:8080/hospital-registration-1.0-SNAPSHOT/
```

> **默认测试账号:**
> - 管理员: 账户 `admin`, 密码 `123456` (4 位账号)
> - 医生: 工号 `1000000001`, 默认密码 `123456` (10 位账号)
> - 患者: 身份证号 `110101200001010011`, 默认密码 `123456` (18 位账号)

---

## 项目结构

```
hospital-registration/
├── docs/                              # 文档
│   └── project-structure.md
├── src/
│   ├── main/
│   │   ├── java/com/hospital/
│   │   │   ├── controller/            # 控制器层 (5个)
│   │   │   ├── service/               # 服务层接口 (12个)
│   │   │   │   └── impl/              # 服务层实现 (12个)
│   │   │   ├── mapper/                # MyBatis Mapper接口 (10个)
│   │   │   ├── pojo/                  # 实体类 (15个)
│   │   │   ├── exception/             # 全局异常处理
│   │   │   └── utils/                 # 工具类 (FTP上传)
│   │   ├── resources/
│   │   │   ├── com/hospital/mapper/   # MyBatis XML映射 (10个)
│   │   │   ├── mybatis/               # MyBatis配置文件
│   │   │   ├── spring/                # Spring配置文件 (5个)
│   │   │   └── application.properties # 应用配置
│   │   └── webapp/
│   │       ├── WEB-INF/
│   │       │   ├── web.xml
│   │       │   └── views/             # JSP视图
│   │       │       ├── admin/         # 管理端页面
│   │       │       ├── doctor/        # 医生端页面
│   │       │       └── patient/       # 患者端页面
│   │       ├── static/                # 静态资源
│   │       └── index.jsp
│   └── test/
├── WEB-INF/                           # 额外的WEB-INF资源
├── hospital-registration.sql          # 数据库初始化脚本
├── pom.xml                            # Maven构建配置
└── README.md
```

---

## 开发者信息

### 关于作者

如果你对这个项目感兴趣，欢迎联系交流!

- Email: zzb070104@163.com
- GitHub: https://github.com/priestZZB

### 贡献指南

欢迎提交 Issue 和 Pull Request! 如果有好的建议或发现 Bug，请先开 Issue 讨论。

---

## License

[MIT License](LICENSE)

---

## 安全提示

本项目为教学 / 毕设用途，**不建议直接用于生产环境**。若需上线使用，请优先解决以下问题:

1. 密码加密: 采用 BCrypt 等哈希算法替代明文存储
2. 会话管理: 使用 Redis + JWT / Session 替代静态变量
3. SQL 注入防护: 检查所有 `${}` 替换为 `#{}`
4. 验证码: 登录 / 注册增加验证码机制
5. 权限校验: 增加接口鉴权拦截器
