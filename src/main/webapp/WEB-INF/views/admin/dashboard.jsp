<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>医院挂号系统 - 管理员面板</title>
    <script src="https://res.gemcoder.com/js/reload.js"></script>
    <script src="https://cdn.tailwindcss.com"></script>
    <link
      href="https://cdn.bootcdn.net/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      rel="stylesheet"
    />
  </head>
  <body
    class="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4"
  >
    <!-- [MODULE] abc_主内容区域 -->
    <main class="w-full max-w-md">
      <!-- [MODULE] d23_登录面板 -->
      <div
        class="relative bg-white rounded-2xl shadow-2xl overflow-hidden border-2 border-blue-100 transform transition-all duration-500 hover:shadow-blue-200/50"
      >
        <!-- 顶部装饰条 -->
        <div class="h-2 bg-gradient-to-r from-blue-500 to-blue-700"></div>
        <!-- [MODULE] 33f_登录面板:医院标志区域 -->
        <div class="flex justify-center pt-6 pb-2">
          <div
            class="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center"
          >
            <i class="fas fa-hospital text-3xl text-blue-600"> </i>
          </div>
        </div>
        <!-- [/MODULE] 33f_登录面板:医院标志区域 -- 显示医院图标，使用蓝色圆形背景 -->
        <!-- [MODULE] 45g_登录面板:标题区域 -->
        <div class="text-center px-6">
          <h1
            class="text-[clamp(1.5rem,3vw,2rem)] font-bold text-blue-800 mb-1"
          >
            医院挂号系统
          </h1>
          <p class="text-blue-500 font-medium mb-2">管理员面板</p>
          <div class="w-20 h-1 bg-blue-300 mx-auto rounded-full"></div>
        </div>
        <!-- [/MODULE] 45g_登录面板:标题区域 -- 包含系统标题、副标题和装饰线 -->
        <!-- [MODULE] 67h_登录面板:欢迎信息 -->
        <div class="text-center py-4 px-6">
          <p class="text-blue-700 font-medium">欢迎管理员！</p>
          <p class="text-blue-400 text-sm mt-1">请选择您要进行的操作</p>
        </div>
        <!-- [/MODULE] 67h_登录面板:欢迎信息 -- 显示欢迎语和操作提示 -->
        <!-- [MODULE] 89j_登录面板:功能按钮 -->
        <div class="px-8 pb-10 space-y-4">
          <button
            id="enter-btn"
            class="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-blue-500 to-blue-700 text-white font-medium shadow-lg shadow-blue-300/30 hover:shadow-blue-400/40 transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center"
            onclick="location.href='${pageContext.request.contextPath}/admin/main'"
          >
            <i class="fas fa-sign-in-alt mr-2"> </i>
            <span> 进入管理系统 </span>
          </button>
          <button
            id="exit-btn"
            class="w-full py-3 px-4 rounded-xl bg-white border-2 border-blue-200 text-blue-700 font-medium hover:bg-blue-50 transition-all duration-300 flex items-center justify-center"
            onclick="location.href='${pageContext.request.contextPath}/login'"
          >
            <i class="fas fa-sign-out-alt mr-2"> </i>
            <span> 退出登录 </span>
          </button>
        </div>
        <!-- [/MODULE] 89j_登录面板:功能按钮 -- 包含"进入管理系统"和"退出登录"两个按钮，前者使用蓝色渐变背景，后者使用白色背景蓝色边框 -->
        <!-- 装饰元素 -->
        <div
          class="absolute -bottom-6 -right-6 w-24 h-24 bg-blue-50 rounded-full opacity-50"
        ></div>
        <div
          class="absolute -top-8 -left-8 w-20 h-20 bg-blue-100 rounded-full opacity-50"
        ></div>
      </div>
      <!-- [/MODULE] d23_登录面板 -- 医院挂号系统管理员登录界面，包含标题、欢迎语和操作按钮 -->
      <!-- [MODULE] 78k_页脚信息 -->
      <div class="text-center mt-6 text-blue-500 text-sm">
        <p> 2025 医院挂号系统 - 版权所有</p>
        <div class="flex justify-center space-x-4 mt-2">
          <a
            href="javascript:void(0);"
            class="hover:text-blue-700 transition-colors"
          >
            <i class="fas fa-question-circle"> </i>
            帮助中心
          </a>
          <a
            href="javascript:void(0);"
            class="hover:text-blue-700 transition-colors"
          >
            <i class="fas fa-shield-alt"> </i>
            隐私政策
          </a>
        </div>
      </div>
      <!-- [/MODULE] 78k_页脚信息 -- 显示版权信息、帮助中心和隐私政策链接 -->
    </main>
    <!-- [/MODULE] abc_主内容区域 -- 医院挂号系统管理员登录页面的主要内容 -->
    <!-- [JSMOD] eft_登录功能 -->
    <script id="login-script">
      document.addEventListener('DOMContentLoaded', function () {
        // 获取按钮元素
        var enterBtn = document.getElementById('enter-btn');
        var exitBtn = document.getElementById('exit-btn');

        // 添加页面加载动画效果
        var loginPanel = document.querySelector('[MODULE="d23_登录面板"]');
        setTimeout(function () {
          loginPanel.classList.remove('opacity-0', 'translate-y-10');
          loginPanel.classList.add('opacity-100', 'translate-y-0');
        }, 100);
      });
    </script>
    <!-- [/JSMOD] eft_登录功能 -- 处理登录界面的交互逻辑，包括"进入管理系统"和"退出登录"按钮的点击事件，以及页面加载动画效果 -->
  </body>
</html>