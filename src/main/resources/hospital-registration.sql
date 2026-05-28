CREATE DATABASE IF NOT EXISTS hospital_registration DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE hospital_registration;



create table admin
(
    id          int auto_increment comment '管理员ID'
        primary key,
    account     char(4)  not null comment '管理员账号',
    password    char(16) not null comment '管理员密码',
    name        char(16) null comment '管理员姓名',
    create_time datetime not null,
    update_time datetime not null,
    constraint account
        unique (account)
)
    charset = utf8mb3;

create table admin_log
(
    id             int auto_increment
        primary key,
    admin_id       int         not null comment '管理员id',
    operation      varchar(10) not null comment '操作：0-删除操作；1-添加操作；2-修改操作；d-医生；r-诊室；o-科室；a-医生申请·；w-排班',
    operation_time datetime    not null,
    detail         varchar(50) null comment '详情'
)
    comment '管理员日志';

create table apply
(
    id          int auto_increment comment '申请ID'
        primary key,
    doctor_id   int               not null comment '医生ID',
    workday_id  int               not null comment '工作日ID',
    reason      text              not null comment '申请原因',
    create_time datetime          not null comment '申请提交时间',
    update_time datetime          not null,
    request     smallint unsigned not null comment '申请类型：1出诊/0停诊',
    state       smallint unsigned null comment '状态：2等待处理/1同意/0拒绝'
)
    charset = utf8mb3;

create index did
    on apply (doctor_id);

create index wid
    on apply (workday_id);

create table doctor
(
    id          int auto_increment comment '医生ID'
        primary key,
    account     char(10)                  not null comment '医生账号',
    password    char(16) default '123456' not null comment '医生密码',
    name        char(16)                  null comment '医生姓名',
    gender      smallint                  null comment '性别',
    age         tinyint                   null comment '年龄',
    office_id   int      default 0        not null comment '所属科室ID',
    room_id     int      default 0        not null comment '所属诊室ID',
    career      smallint unsigned         null comment '职称',
    description varchar(255)              null comment '医生描述',
    magic       varchar(200)              null comment '照片路径',
    create_time datetime                  not null,
    update_time datetime                  not null,
    constraint account
        unique (account)
)
    charset = utf8mb3;

create index oid
    on doctor (office_id);

create index rid
    on doctor (room_id);

create table medicine
(
    id            int auto_increment
        primary key,
    medicine_name varchar(10)   not null,
    price         int default 0 not null,
    description   text          null,
    constraint medicine_pk2
        unique (medicine_name)
);

create table office
(
    id          int auto_increment comment '科室ID'
        primary key,
    office_name char(16)                 not null comment '科室名称',
    description varchar(255)             null comment '科室描述',
    doctor_num  int unsigned default '0' not null comment '科室医生数量',
    create_time datetime                 not null,
    update_time datetime                 not null,
    constraint officename
        unique (office_name)
)
    comment '科室表' charset = utf8mb3;

create table patient
(
    id          int auto_increment comment '患者ID'
        primary key,
    account     char(18)                  not null comment '患者账号',
    name        char(16)                  null comment '患者姓名',
    phone       varchar(12)               not null comment '患者手机号',
    email       char(32)                  null comment '患者邮箱',
    password    char(32) default '123456' not null comment '患者密码',
    create_time datetime                  not null,
    update_time datetime                  not null,
    age         smallint unsigned         not null,
    gender      smallint                  not null,
    constraint account
        unique (account),
    constraint patient_pk
        unique (phone)
)
    charset = utf8mb3;

create table project
(
    id           int           not null
        primary key,
    project_name varchar(10)   not null,
    price        int default 0 not null,
    description  text          null,
    constraint project_pk2
        unique (project_name)
);

create table registration_record
(
    id            int auto_increment comment '记录ID'
        primary key,
    patient_id    int               not null comment '患者ID',
    doctor_id     int               not null comment '医生ID',
    workday_id    int               not null comment '工作日ID',
    medicine      text              null comment '药品',
    project       text              null comment '检查项目',
    serial_number int unsigned      not null comment '就诊序号',
    state         smallint unsigned null comment '状态：1成功/0取消/2完成/3未支付/4爽约',
    order_num     varchar(100)      not null comment '订单号',
    create_time   datetime          not null,
    update_time   datetime          not null
)
    charset = utf8mb3;

create index pid
    on registration_record (patient_id);

create index registration_record_doctor_id_index
    on registration_record (doctor_id);

create index wid
    on registration_record (workday_id);

create table room
(
    id          int auto_increment comment '诊室ID'
        primary key,
    office_id   int           not null comment '所属科室ID',
    room_name   char(16)      not null comment '诊室名称',
    doctor_num  int default 0 not null comment '诊室医生数量',
    create_time datetime      not null,
    update_time datetime      not null
)
    comment '诊室表' charset = utf8mb3;

create index oid
    on room (office_id);

create table workday
(
    id             int auto_increment comment '工作日ID'
        primary key,
    doctor_id      int                      not null comment '医生ID',
    start_worktime datetime                 not null comment '开始工作时间',
    end_worktime   datetime                 not null comment '结束工作时间',
    patient_num    int          default 0   not null comment '该时段号源剩余数量',
    fee            int unsigned default '0' not null comment '挂号费',
    create_time    datetime                 not null,
    update_time    datetime                 not null
)
    charset = utf8mb3;

create index did
    on workday (doctor_id);

