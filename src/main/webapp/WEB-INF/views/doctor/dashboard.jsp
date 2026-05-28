<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8" />
    <meta content="width=device-width, initial-scale=1.0" name="viewport" />
    <title>医院挂号系统 - 医生面板</title>
    <script src="https://res.gemcoder.com/js/reload.js"></script>
    <script src="https://cdn.tailwindcss.com"></script>
    <link
      href="https://cdn.bootcdn.net/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      rel="stylesheet"
    />
    <script>
      tailwind.config = {
        theme: {
          extend: {
            colors: {
              primary: '#165DFF',
              secondary: '#36CFC9',
              accent: '#4080FF',
              neutral: '#F5F7FA',
              'neutral-dark': '#E5E6EB'
            },
            fontFamily: {
              inter: ['Inter', 'system-ui', 'sans-serif']
            },
            boxShadow: {
              'card': '0 10px 30px -5px rgba(22, 93, 255, 0.1)',
              'button': '0 4px 14px 0 rgba(22, 93, 255, 0.4)'
            }
          }
        }
      };
    </script>
    <style type="text/tailwindcss">
      @layer utilities {
          .content-auto {
              content-visibility: auto;
          }
          .bg-gradient-medical {
              background: linear-gradient(135deg, #165DFF 0%, #36CFC9 100%);
          }
          .bg-gradient-button {
              background: linear-gradient(90deg, #165DFF 0%, #4080FF 100%);
          }
          .text-shadow {
              text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          }
          .animate-float {
              animation: float 6s ease-in-out infinite;
          }
          .animate-pulse-slow {
              animation: pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
          }
          @keyframes float {
              0% { transform: translateY(0px); }
              50% { transform: translateY(-15px); }
              100% { transform: translateY(0px); }
          }
      }
    </style>
  </head>
  <body class="font-inter min-h-screen overflow-x-hidden">
    <!-- [MODULE] a7f_医疗系统登录页面 -->
    <div
      class="relative min-h-screen flex items-center justify-center bg-neutral overflow-hidden"
    >
      <!-- 背景装饰元素 -->
      <div
        class="absolute inset-0 overflow-hidden z-0 bg-cover bg-center"
        style='background-image: url("https://design.gemcoder.com/staticResource/echoAiSystemImages/7a3023b38daf165fd8dee8a67a64cd49.png");'
      >
        <div
          class="absolute top-1/4 -left-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl"
        ></div>
        <div
          class="absolute bottom-1/3 -right-20 w-80 h-80 bg-secondary/5 rounded-full blur-3xl"
        ></div>
        <div
          class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 rounded-full blur-3xl"
        ></div>
        <!-- 网格背景 -->
        <div
          class="absolute inset-0 bg-[url(&quot;data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMxNjVFRkYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTYwIDYwaC02djZoNnoiLz48cGF0aCBkPSJNNjAgNTRoLTZ2Nmg2eiIvPjxwYXRoIGQ9Ik02MCA0OGgtNnY2aDZ6Ii8+PHBhdGggZD0iTTYwIDQyaC02djZoNnoiLz48cGF0aCBkPSJNNjAgMzZoLTZ2Nmg2eiIvPjxwYXRoIGQ9Ik02MCAzMmgLTZ2Nmg2eiIvPjxwYXRoIGQ9Ik02MCAxOGgtNnY2aDZ6Ii8+PHBhdGggZD0iTTYwIDEyaC02djZoNnoiLz48cGF0aCBkPSJNNjAgNnY2aC02VjZoNnoiLz48L2c+PC9nPjwvc3ZnPg==&quot;)] opacity-30"
        ></div>
      </div>
      <!-- [MODULE] b2d_登录卡片区域 -->
      <div class="relative z-10 w-full max-w-md mx-4">
        <!-- [MODULE] c3e_医院系统logo -->
        <div class="flex justify-center mb-8"></div>
        <!-- [/MODULE] c3e_医院系统logo -->
        <!-- [MODULE] d4f_登录卡片容器 -->
        <div
          class="bg-white rounded-2xl shadow-card p-8 relative overflow-hidden transform transition-all duration-500 hover:shadow-lg"
        >
          <!-- 装饰元素 -->
          <div
            class="absolute -top-10 -right-10 w-32 h-32 bg-primary/5 rounded-full"
          ></div>
          <div
            class="absolute -bottom-10 -left-10 w-32 h-32 bg-secondary/5 rounded-full"
          ></div>
          <!-- [MODULE] e5g_系统标题区域 -->
          <div class="text-center mb-8 relative z-10">
            <h1
              class="text-[clamp(1.75rem,5vw,2.5rem)] font-bold text-gray-800 mb-2 text-shadow"
            >
              医院挂号系统
            </h1>
            <p class="text-lg text-primary font-medium mb-1">医生面板</p>
            <p class="text-gray-500">欢迎医生！</p>
          </div>
          <!-- [/MODULE] e5g_系统标题区域 -- 包含系统标题"医院挂号系统"、副标题"医生面板"和欢迎语"欢迎医生！" -->
          <!-- [MODULE] f6h_快捷功能入口 -->
          <div class="space-y-4 mb-8">
            <!-- [MODULE] g7i_进入医生系统按钮 -->
            <button
              class="w-full bg-gradient-button text-white py-4 px-6 rounded-xl shadow-button hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center"
              id="enter-system"
              onclick="location.href='${pageContext.request.contextPath}/doctor/main'"
            >
              <i class="fas fa-user-md mr-3 text-xl"> </i>
              <span class="text-lg font-medium"> 进入医生系统 </span>
            </button>
            <!-- [/MODULE] g7i_进入医生系统按钮 -- 点击后进入医生系统主界面 -->
            <!-- [MODULE] h8j_退出登录按钮 -->
            <button
              class="w-full bg-white border border-neutral-dark text-primary py-4 px-6 rounded-xl hover:bg-neutral transition-all duration-300 flex items-center justify-center"
              id="logout-btn"
              onclick="location.href='${pageContext.request.contextPath}/login'"
            >
              <i class="fas fa-sign-out-alt mr-3 text-xl"> </i>
              <span class="text-lg font-medium"> 退出登录 </span>
            </button>
            <!-- [/MODULE] h8j_退出登录按钮 -- 点击后退出当前登录状态 -->
          </div>
          <!-- [/MODULE] f6h_快捷功能入口 -- 包含"进入医生系统"和"退出登录"两个主要操作按钮 -->
          <!-- [MODULE] i9k_辅助功能区域 -->
          <div
            class="pt-6 border-t border-gray-100 text-center text-sm text-gray-500"
          >
            <div class="flex justify-center space-x-6 mb-4">
              <button class="hover:text-primary transition-colors">
                <i class="fas fa-question-circle mr-1"> </i>
                帮助中心
              </button>
              <button class="hover:text-primary transition-colors">
                <i class="fas fa-life-ring mr-1"> </i>
                技术支持
              </button>
            </div>
            <p> 2023 医院挂号系统 - 医生平台 v1.2.0</p>
          </div>
          <!-- [/MODULE] i9k_辅助功能区域 -- 包含帮助中心、技术支持链接和版权信息 -->
        </div>
        <!-- [/MODULE] d4f_登录卡片容器 -- 包含系统标题、快捷功能入口和辅助功能区域的白色卡片容器 -->
        <!-- 浮动医疗元素装饰 -->
        <div
          class="absolute -bottom-10 -left-10 w-24 h-24 animate-float hidden md:block"
        ></div>
        <div
          class="absolute -top-10 -right-10 w-20 h-20 animate-float animation-delay-2000 hidden md:block"
        ></div>
      </div>
      <!-- [/MODULE] b2d_登录卡片区域 -- 包含系统logo、登录卡片容器和装饰性医疗元素 -->
    </div>
    <!-- [/MODULE] a7f_医疗系统登录页面 -- 医院挂号系统的医生登录界面，包含背景装饰、登录卡片和功能按钮 -->
    <!-- [JSMOD] j0k_登录页面交互逻辑 -->
    <script id="login-script">
      document.addEventListener('DOMContentLoaded', function () {
        // 获取按钮元素
        var enterSystemBtn = document.getElementById('enter-system');
        var logoutBtn = document.getElementById('logout-btn');

        // 进入医生系统按钮点击事件
        enterSystemBtn.addEventListener('click', function () {
          // 添加点击动画效果
          enterSystemBtn.classList.add('scale-95');
          setTimeout(function () {
            enterSystemBtn.classList.remove('scale-95');

            // 这里可以添加实际的页面跳转逻辑
            alert('正在进入医生系统...');
            // window.location.href = 'doctor-dashboard.html';
          }, 200);
        });

        // 退出登录按钮点击事件
        logoutBtn.addEventListener('click', function () {
          // 添加点击动画效果
          logoutBtn.classList.add('scale-95');
          setTimeout(function () {
            logoutBtn.classList.remove('scale-95');

            // 这里可以添加实际的退出登录逻辑
            if (confirm('确定要退出登录吗？')) {
              alert('已退出登录');
              // window.location.href = 'login.html';
            }
          }, 200);
        });

        // 添加卡片悬停效果
        var card = document.querySelector('.rounded-2xl.shadow-card');
        if (card) {
          card.addEventListener('mouseenter', function () {
            card.classList.add('shadow-xl');
            card.classList.add('translate-y-[-5px]');
          });
          card.addEventListener('mouseleave', function () {
            card.classList.remove('shadow-xl');
            card.classList.remove('translate-y-[-5px]');
          });
        }
      });
    </script>
    <!-- [/JSMOD] j0k_登录页面交互逻辑 -->
  </body>
</html>