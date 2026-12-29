# 篮球馆场地在线预约小程序

[99源码网 · 项目介绍与原系统资料](https://ym.maptoface.com/archives/57226)

场馆管理员维护场地、开放时段和可预约状态。用户通过小程序浏览场地、选择时段并提交预约。

## 原系统运行截图

图片来自原项目的运行记录。公开仓库只提供空表结构，初始化后不会自动出现图中的业务数据。

**图 1　场馆运营概览**

![场馆运营概览](docs/1.jpg)

**图 2　场地图片与基本信息**

![场地图片与基本信息](docs/2.jpg)

**图 3　时间段设置**

![时间段设置](docs/3.jpg)

**图 4　预约状态列表**

![预约状态列表](docs/4.jpg)

## 架构与源码导航

| 源码路径 | 阅读重点 |
| --- | --- |
| [WfuhuiApplication](src/main/java/com/wfuhui/WfuhuiApplication.java) | 服务启动与组件扫描 |
| [ApiGymAppointController](src/main/java/com/wfuhui/modules/gym/api/ApiGymAppointController.java) | 用户端接口的请求参数和返回值 |
| [页面模板](src/main/resources/views/admin/index.html) | 对照页面操作与接口请求 |
| [数据源配置](src/main/resources/application-dev.yml) | 数据库名、端口与本地文件路径 |

### 关键数据关系

场地档案与图片分别在 `g_gym`、`g_gym_pic`。查看预约时先查 `g_gym_appoint`，再对照 `g_order`、`g_order_gym` 核对订单。

## 在本地运行

建议使用 JDK 8、Maven 3 和 MySQL 5.7。请在隔离开发环境中运行。

### 1. 准备数据库

在 MySQL 客户端中使用独立的测试库，先将 SOURCE 后的路径替换为 [schema.sql](schema.sql) 的绝对路径。脚本共定义 13 张表。

~~~sql
CREATE DATABASE basketball CHARACTER SET utf8mb4;
USE basketball;
SOURCE D:/demo/basketball-slots-mini/schema.sql;
SHOW TABLES;
~~~

### 2. 配置与启动

在项目根目录导入 pom.xml。设置本地环境变量 `DB_USERNAME` 和 `DB_PASSWORD`，并核对数据源地址。

默认使用 dev 配置。为 `JWT_SECRET` 设置独立的本地随机密钥。微信相关参数由 [application.yml](src/main/resources/application.yml) 中的 WX 系列环境变量提供，未设置时相关服务不可用。上传目录指向本地 local-data 目录。

在已设置环境变量的终端执行以下命令，或直接运行 `com.wfuhui.WfuhuiApplication`。

~~~sh
mvn spring-boot:run
~~~

微信开发者工具导入 [miniapp](miniapp/app.json)，填写自己的测试 AppID。[app.js](miniapp/app.js) 默认指向模拟器本机 10001 端口。真机调试请换成设备可访问的合法域名。

### 3. 验证入口与排错

访问 `http://localhost:10001/`。未预置账号，请按照登录逻辑初始化本地 `sys_user` 记录。如果端口已被占用，修改服务端口后请同步修改前端请求和文件服务地址。服务端未附带上传文件和第三方凭据。

### 4. 业务验证建议

先为测试场地配置两个时段，用模拟用户预约其中一个，刷新管理端查看状态，再检查取消预约后时段是否恢复。

## 适用范围

已核对源码入口、数据库表名和配图路径。以上为本地复现步骤，未完成整套系统的编译、数据库导入与联机测试。旧依赖及原有权限逻辑需要进一步审查，仅建议在隔离环境学习。请使用虚构数据，不要开放公网访问。

## 许可

自有代码使用 [MIT](LICENSE)。保留原作者注释，第三方库、界面组件与素材按各自许可使用。
