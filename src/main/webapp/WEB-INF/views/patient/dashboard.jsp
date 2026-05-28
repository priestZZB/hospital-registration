<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>医院挂号系统 - 患者面板</title>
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
              secondary: '#36CBCB',
              accent: '#4080FF',
              light: '#E8F3FF',
              dark: '#0E42D2'
            },
            fontFamily: {
              sans: ['Inter', 'system-ui', 'sans-serif']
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
          .text-shadow {
              text-shadow: 0 2px 4px rgba(0,0,0,0.1);
          }
          .card-shadow {
              box-shadow: 0 10px 30px -5px rgba(22, 93, 255, 0.15);
          }
          .bg-gradient-medical {
              background: linear-gradient(135deg, #165DFF 0%, #36CBCB 100%);
          }
      }
    </style>
  </head>
  <body class="min-h-screen flex items-center justify-center overflow-hidden">
    <!-- 背景图片 -->
    <div class="fixed inset-0 z-0">
      <img
        src="https://design.gemcoder.com/staticResource/echoAiSystemImages/22ea118a5b5a95bc15b90501a39a6983.png"
        alt="医院背景"
        class="w-full h-full object-cover opacity-20"
      />
    </div>
    <!-- [MODULE] a1b_主内容区域 -->
    <div class="relative z-10 w-full max-w-4xl px-4 py-8">
      <!-- [MODULE] c3d_医院挂号系统卡片 -->
      <div
        class="bg-white rounded-2xl card-shadow overflow-hidden transform transition-all duration-300 hover:scale-[1.01]"
      >
        <!-- 顶部装饰条 -->
        <div class="h-2 bg-gradient-medical"></div>
        <!-- [MODULE] e5f_医院挂号系统:头部区域 -->
        <div class="p-8 border-b border-gray-100">
          <div class="flex items-center justify-between mb-2">
            <div class="flex items-center space-x-3">
              <div
                class="w-12 h-12 rounded-full bg-light flex items-center justify-center"
              >
                <i class="fas fa-hospital text-primary text-2xl"> </i>
              </div>
              <h1
                class="text-[clamp(1.8rem,4vw,2.5rem)] font-bold text-gray-800"
              >
                医院挂号系统
              </h1>
            </div>
            <div class="hidden md:flex items-center space-x-2">
              <span class="text-sm text-gray-500"> 24小时服务热线: </span>
              <span class="text-sm font-medium text-primary">
                400-123-4567
              </span>
            </div>
          </div>
          <p class="text-lg text-gray-500 ml-15">患者面板</p>
        </div>
        <!-- [/MODULE] e5f_医院挂号系统:头部区域 -- 包含系统标题、患者面板副标题和服务热线 -->
        <!-- [MODULE] g7h_医院挂号系统:内容区域 -->
        <div class="p-8 md:p-12">
          <div
            class="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12"
          >
            <!-- 左侧欢迎信息 -->
            <div class="w-full md:w-1/2 space-y-6">
              <div class="space-y-2">
                <h2 class="text-2xl md:text-3xl font-bold text-gray-800">
                  欢迎患者！
                </h2>
                <p class="text-gray-600 leading-relaxed">
                  感谢您使用我们的医院挂号系统。通过本系统，您可以方便快捷地预约医生门诊，查询就诊信息，管理您的健康档案。
                </p>
              </div>
              <div class="grid grid-cols-2 gap-4 mt-4">
                <div
                  class="bg-light rounded-lg p-4 flex flex-col items-center text-center"
                >
                  <i class="fas fa-calendar-check text-primary text-xl mb-2">
                  </i>
                  <span class="text-sm text-gray-600"> 便捷预约 </span>
                </div>
                <div
                  class="bg-light rounded-lg p-4 flex flex-col items-center text-center"
                >
                  <i class="fas fa-clock text-primary text-xl mb-2"> </i>
                  <span class="text-sm text-gray-600"> 减少等待 </span>
                </div>
                <div
                  class="bg-light rounded-lg p-4 flex flex-col items-center text-center"
                >
                  <i class="fas fa-file-medical-alt text-primary text-xl mb-2">
                  </i>
                  <span class="text-sm text-gray-600"> 电子病历 </span>
                </div>
                <div
                  class="bg-light rounded-lg p-4 flex flex-col items-center text-center"
                >
                  <i class="fas fa-shield-alt text-primary text-xl mb-2"> </i>
                  <span class="text-sm text-gray-600"> 隐私保护 </span>
                </div>
              </div>
              <div class="pt-4 text-sm text-gray-500 flex items-center">
                <i class="fas fa-info-circle text-primary mr-2"> </i>
                <span> 请选择下方操作按钮继续您的就医流程 </span>
              </div>
            </div>
            <!-- 右侧操作按钮 -->
            <div class="w-full md:w-1/2 flex flex-col space-y-4">
              <button
                class="w-full py-4 px-6 bg-primary hover:bg-dark text-white font-medium rounded-xl transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center space-x-3 group relative overflow-hidden"
                onclick="location.href='${pageContext.request.contextPath}/patient/main'"
              >
                <i
                  class="fas fa-stethoscope text-lg group-hover:scale-110 transition-transform"
                >
                </i>
                <span> 进入挂号预约系统 </span>
                <i
                  class="fas fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"
                >
                </i>
                <div
                  class="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </button>
              <button
                class="w-full py-4 px-6 bg-white border border-gray-300 text-gray-700 font-medium rounded-xl transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center space-x-3 hover:border-primary hover:text-primary relative overflow-hidden"
                onclick="location.href='${pageContext.request.contextPath}/login'"
              >
                <i class="fas fa-sign-out-alt text-lg"> </i>
                <span> 退出登录 </span>
              </button>
              <div
                class="mt-6 p-4 bg-light/50 rounded-xl text-sm text-gray-600"
              >
                <div class="flex items-start space-x-2">
                  <i class="fas fa-info-circle text-primary mt-0.5"> </i>
                  <p>
                    登录状态将保持30分钟，如长时间未操作，请重新登录以确保账户安全。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- [/MODULE] g7h_医院挂号系统:内容区域 -- 包含欢迎信息、系统优势功能图标和操作按钮 -->
        <!-- [MODULE] i9j_医院挂号系统:底部区域 -->
        <div
          class="p-6 bg-gray-50 border-t border-gray-100 text-center text-sm text-gray-500"
        >
          <p> 2023 医院挂号系统 版权所有 | 京ICP备12345678号</p>
        </div>
        <!-- [/MODULE] i9j_医院挂号系统:底部区域 -- 包含版权信息和备案号 -->
      </div>
      <!-- [/MODULE] c3d_医院挂号系统卡片 -- 医院挂号系统的主卡片，包含头部、内容和底部区域 -->
      <!-- 装饰元素 -->
      <div
        class="absolute -bottom-6 -left-6 w-24 h-24 bg-primary/10 rounded-full blur-xl hidden md:block"
      ></div>
      <div
        class="absolute -top-8 -right-8 w-32 h-32 bg-secondary/10 rounded-full blur-xl hidden md:block"
      ></div>
    </div>
    <!-- [/MODULE] a1b_主内容区域 -- 包含医院挂号系统的完整界面 -->
    <!-- [JSMOD] k2l_页面交互效果 -->
    <script id="page-interactions">
      document.addEventListener('DOMContentLoaded', function () {
        // 添加页面载入动画
        var mainContent = document.querySelector('.card-shadow');
        mainContent.style.opacity = '0';
        mainContent.style.transform = 'translateY(20px)';
        setTimeout(function () {
          mainContent.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
          mainContent.style.opacity = '1';
          mainContent.style.transform = 'translateY(0)';
        }, 100);
      });
    </script>
    <!-- [/MODULE] k2l_页面交互效果 -- 包含按钮点击效果、操作逻辑和页面载入动画 -->
  </body>
</html>