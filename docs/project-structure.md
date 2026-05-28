# 项目结构说明

## 目录结构

```
hospital-registration/
├── docs/                    # 文档目录
│   └── project-structure.md # 项目结构说明
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/hospital/
│   │   │       ├── controller/     # 控制器层
│   │   │       ├── mapper/         # 数据访问层接口
│   │   │       ├── pojo/           # 实体类
│   │   │       └── server/         # 服务层
│   │   │           └── impl/       # 服务层实现
│   │   ├── resources/
│   │   │   ├── com/hospital/mapper/ # MyBatis映射文件
│   │   │   ├── mybatis/            # MyBatis配置文件
│   │   │   ├── spring/             # Spring配置文件
│   │   │   ├── application.yml     # 应用配置文件
│   │   │   ├── db.properties       # 数据库配置文件
│   │   │   └── logback.xml         # 日志配置文件
│   │   └── webapp/
│   │       ├── WEB-INF/
│   │       │   └── web.xml         # Web配置文件
│   │       └── index.jsp           # 首页
│   └── test/
│       ├── java/com/hospital/      # 测试代码
│       └── resources/              # 测试资源文件
└── pom.xml                         # Maven配置文件
```

## 配置文件说明

### Spring配置文件

1. **applicationContext.xml** - 主配置文件，导入其他配置文件
2. **applicationContext-dao.xml** - 数据访问层配置，包括数据源、MyBatis等
3. **applicationContext-service.xml** - 服务层配置，组件扫描等
4. **applicationContext-web.xml** - Web层配置，控制器、视图解析器等

### MyBatis配置文件

1. **mybatis-config.xml** - MyBatis核心配置文件，包括设置、别名等

### 其他配置文件

1. **db.properties** - 数据库连接配置
2. **logback.xml** - 日志配置
3. **application.yml** - 应用配置（备用）

## 设计原则

1. **分层架构** - 严格按照控制层、服务层、数据访问层分离
2. **配置分离** - 不同功能模块的配置文件独立管理
3. **易于维护** - 清晰的目录结构和命名规范
4. **可扩展性** - 模块化设计，便于功能扩展