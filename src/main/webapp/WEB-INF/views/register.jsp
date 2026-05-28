<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8" />
    <meta content="width=device-width, initial-scale=1.0" name="viewport" />
    <title>安和医院 - 患者注册</title>
    <script src="https://res.gemcoder.com/js/reload.js"></script>
    <script src="https://cdn.tailwindcss.com"></script>
    <link
      href="https://cdn.bootcdn.net/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      rel="stylesheet"
    />
  </head>
  <body
    class="bg-gray-100 min-h-screen flex items-center justify-center p-4 relative"
  >
    <!-- [MODULE] 7g8_页面背景层 -->
    <div class="absolute inset-0 z-0">
      <img
        alt="医疗背景"
        class="w-full h-full object-cover opacity-10"
        src="https://design.gemcoder.com/staticResource/echoAiSystemImages/fd8894bbc9f4eb239411dd61a4caf31e.png"
      />
    </div>
    <!-- [/MODULE] 7g8_页面背景层 -- 页面最底层的医疗主题背景图片，半透明效果 -->
    <div
      class="w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row relative z-10 transform transition-all duration-300 hover:shadow-3xl"
    >
      <!-- [MODULE] a1b_左侧宣传区域 -->
      <div class="md:w-1/2 bg-blue-600 relative overflow-hidden">
        <div class="absolute inset-0 bg-blue-900/30 z-10"></div>
        <img
          alt="安和医院环境"
          class="absolute inset-0 w-full h-full object-cover"
          src="https://design.gemcoder.com/staticResource/echoAiSystemImages/c17f8834eafa24473043a0060d03a7ca.png"
        />
        <div
          class="relative z-20 h-full flex flex-col justify-center p-12 text-white"
        >
          <h1
            class="text-[clamp(2rem,5vw,3.5rem)] font-bold mb-6 leading-tight"
          >
            安和医院
          </h1>
          <p class="text-[clamp(1rem,2vw,1.25rem)] max-w-md text-blue-100">
            致力于提供专业、高效、贴心的医疗服务，守护您和家人的健康
          </p>
        </div>
      </div>
      <!-- [/MODULE] a1b_左侧宣传区域 -- 包含医院宣传图片、医院名称和服务标语 -->
      <!-- [MODULE] c3d_右侧注册表单区域 -->
      <div class="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
        <!-- [MODULE] e5f_注册表单:页面标题 -->
        <div class="mb-8">
          <h2 class="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
            医院挂号系统 - 患者注册
          </h2>
          <p class="text-gray-500">请填写以下信息完成注册</p>
        </div>
        <!-- [/MODULE] e5f_注册表单:页面标题 -- 包含注册表单标题和提示文字 -->
        <!-- [MODULE] g7h_注册表单:表单内容 -->
        <form class="space-y-6" id="registrationForm">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- [MODULE] i9j_注册表单:账号输入 -->
            <div class="md:col-span-2">
              <label
                class="block text-sm font-medium text-gray-700 mb-1"
                for="idNumber"
              >
                账号
              </label>
              <div class="relative">
                <span
                  class="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500"
                >
                  <i class="fas fa-id-card"> </i>
                </span>
                <input
                  class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                  id="idNumber"
                  maxlength="18"
                  name="idNumber"
                  placeholder="请输入18位身份证号码"
                  required
                  type="text"
                />
              </div>
            </div>
            <!-- [/MODULE] i9j_注册表单:账号输入 -- 用于输入18位身份证号码，带身份证图标 -->
            <!-- [MODULE] k0l_注册表单:密码输入 -->
            <div class="md:col-span-2">
              <label
                class="block text-sm font-medium text-gray-700 mb-1"
                for="password"
              >
                密码
              </label>
              <div class="relative">
                <span
                  class="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500"
                >
                  <i class="fas fa-lock"> </i>
                </span>
                <input
                  class="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                  id="password"
                  name="password"
                  placeholder="请设置密码"
                  required
                  type="password"
                />
                <button
                  class="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700 focus:outline-none"
                  id="togglePassword"
                  type="button"
                >
                  <i class="fas fa-eye"> </i>
                </button>
              </div>
            </div>
            <!-- [/MODULE] k0l_注册表单:密码输入 -- 用于输入密码，带锁图标和密码显示/隐藏切换功能 -->
            <!-- [MODULE] m2n_注册表单:姓名输入 -->
            <div>
              <label
                class="block text-sm font-medium text-gray-700 mb-1"
                for="fullName"
              >
                姓名
              </label>
              <div class="relative">
                <span
                  class="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500"
                >
                  <i class="fas fa-user"> </i>
                </span>
                <input
                  class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                  id="fullName"
                  name="fullName"
                  placeholder="请输入您的姓名"
                  required
                  type="text"
                />
              </div>
            </div>
            <!-- [/MODULE] m2n_注册表单:姓名输入 -- 用于输入用户姓名，带用户图标 -->
            <!-- [MODULE] o4p_注册表单:性别选择 -->
            <div>
              <label
                class="block text-sm font-medium text-gray-700 mb-1"
                for="gender"
              >
                性别
              </label>
              <div class="relative">
                <span
                  class="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500"
                >
                  <i class="fas fa-venus-mars"> </i>
                </span>
                <select
                  class="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 appearance-none bg-white"
                  id="gender"
                  name="gender"
                  required
                >
                  <option value>请选择</option>
                  <option value="male">男</option>
                  <option value="female">女</option>
                </select>
                <span
                  class="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 pointer-events-none"
                >
                  <i class="fas fa-chevron-down"> </i>
                </span>
              </div>
            </div>
            <!-- [/MODULE] o4p_注册表单:性别选择 -- 用于选择用户性别，带性别图标和下拉箭头 -->
            <!-- [MODULE] q6r_注册表单:年龄输入 -->
            <div>
              <label
                class="block text-sm font-medium text-gray-700 mb-1"
                for="age"
              >
                年龄
              </label>
              <div class="relative">
                <span
                  class="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500"
                >
                  <i class="fas fa-calendar"> </i>
                </span>
                <input
                  class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                  id="age"
                  max="120"
                  min="0"
                  name="age"
                  placeholder="请输入年龄"
                  required
                  type="number"
                />
              </div>
            </div>
            <!-- [/MODULE] q6r_注册表单:年龄输入 -- 用于输入用户年龄，带日历图标 -->
            <!-- [MODULE] s8t_注册表单:手机号输入 -->
            <div>
              <label
                class="block text-sm font-medium text-gray-700 mb-1"
                for="phoneNumber"
              >
                手机号
              </label>
              <div class="relative">
                <span
                  class="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500"
                >
                  <i class="fas fa-phone"> </i>
                </span>
                <input
                  class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                  id="phoneNumber"
                  maxlength="11"
                  name="phoneNumber"
                  placeholder="请输入手机号"
                  required
                  type="tel"
                />
              </div>
            </div>
            <!-- [/MODULE] s8t_注册表单:手机号输入 -- 用于输入用户手机号，带电话图标 -->
            <!-- [MODULE] u0v_注册表单:邮箱输入 -->
            <div class="md:col-span-2">
              <label
                class="block text-sm font-medium text-gray-700 mb-1"
                for="email"
              >
                邮箱
              </label>
              <div class="relative">
                <span
                  class="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500"
                >
                  <i class="fas fa-envelope"> </i>
                </span>
                <input
                  class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                  id="email"
                  name="email"
                  placeholder="请输入邮箱地址"
                  type="email"
                />
              </div>
            </div>
            <!-- [/MODULE] u0v_注册表单:邮箱输入 -- 用于输入用户邮箱，带邮箱图标 -->
          </div>
          <!-- [MODULE] w2x_注册表单:注册按钮 -->
          <div>
            <button
              class="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition duration-200 transform hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              type="submit"
            >
              注册
            </button>
          </div>
          <!-- [/MODULE] w2x_注册表单:注册按钮 -- 用于提交注册表单，点击后提交用户填写的注册信息 -->
          <!-- [MODULE] y4z_注册表单:底部链接 -->
          <div class="text-center">
            <p class="text-gray-600">
              已有账号？
              <a
                class="text-blue-600 hover:text-blue-800 font-medium transition duration-200"
                href="${pageContext.request.contextPath}/login"
                id="loginLink"
              >
                立即登录
              </a>
            </p>
          </div>
          <!-- [/MODULE] y4z_注册表单:底部链接 -- 包含已有账号的登录链接 -->
          <!-- [MODULE] a6b_注册表单:登录说明 -->
          <div class="text-xs text-gray-500 text-center mt-4">
            <p>管理员/医生请使用工号登录，患者请使用身份证号登录</p>
          </div>
          <!-- [/MODULE] a6b_注册表单:登录说明 -- 包含不同用户类型的登录方式说明 -->
        </form>
        <!-- [/MODULE] g7h_注册表单:表单内容 -- 包含账号、密码、姓名、性别、年龄、手机号、邮箱等输入项以及注册按钮和底部链接 -->
      </div>
      <!-- [/MODULE] c3d_右侧注册表单区域 -- 包含患者注册表单的所有元素 -->
    </div>
    <!-- [JSMOD] d8e_表单交互逻辑 -->
    <script id="formScript">
      document.addEventListener('DOMContentLoaded', () => {
                  // 密码显示/隐藏切换
                  const passwordInput = document.getElementById('password');
                  const togglePassword = document.getElementById('togglePassword');

                  togglePassword.addEventListener('click', () => {
                      const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
                      passwordInput.setAttribute('type', type);

                      // 切换图标
                      togglePassword.querySelector('i').classList.toggle('fa-eye');
                      togglePassword.querySelector('i').classList.toggle('fa-eye-slash');
                  });
                  // 表单验证
                  const registrationForm = document.getElementById('registrationForm');

                  registrationForm.addEventListener('submit', (e) => {
                      e.preventDefault();

                      // 简单表单验证示例
                      const idNumber = document.getElementById('idNumber').value;
                      const password = document.getElementById('password').value;
                      const fullName = document.getElementById('fullName').value;
                      const gender = document.getElementById('gender').value;
                      const age = document.getElementById('age').value;
                      const phoneNumber = document.getElementById('phoneNumber').value;

                      let isValid = true;

                      // 身份证号码验证 (简单验证长度)
                      if (idNumber.length !== 18) {
                          alert('请输入有效的18位身份证号码');
                          isValid = false;
                      }

                      // 密码验证 (简单验证长度)
                      if (password.length < 6) {
                          alert('密码长度不能少于6位');
                          isValid = false;
                      }

                      // 姓名验证
                      if (!fullName.trim()) {
                          alert('请输入您的姓名');
                          isValid = false;
                      }

                      // 性别验证
                      if (!gender) {
                          alert('请选择您的性别');
                          isValid = false;
                      }

                      // 年龄验证
                      if (!age || age < 0 || age > 120) {
                          alert('请输入有效的年龄');
                          isValid = false;
                      }

                      // 手机号验证 (简单验证长度)
                      if (phoneNumber.length !== 11) {
                          alert('请输入有效的11位手机号码');
                          isValid = false;
                      }

                      if (isValid) {
                          // 构造患者对象
                          const patient = {
                              account: idNumber,
                              password: password,
                              name: fullName,
                              gender: gender === 'male' ? 1 : 2,
                              age: parseInt(age),
                              phone: phoneNumber,
                              email: document.getElementById('email').value
                          };

                          // 获取上下文路径
                          const contextPath = '${pageContext.request.contextPath}';
                          
                          // 发送注册请求
                          fetch(contextPath + '/register', {
                              method: 'POST',
                              headers: {
                                  'Content-Type': 'application/json',
                              },
                              body: JSON.stringify(patient)
                          })
                          .then(response => {
                              if (!response.ok) {
                                  throw new Error('网络响应错误');
                              }
                              return response.json();
                          })
                          .then(data => {
                              if (data.code === 200) {
                                  alert('注册成功！');
                                  registrationForm.reset();
                                  // 跳转到登录页面
                                  window.location.href = contextPath + '/login';
                              } else {
                                  alert('注册失败: ' + data.message);
                              }
                          })
                          .catch(error => {
                              console.error('Error:', error);
                              alert('注册请求失败，请稍后重试');
                          });
                      }
                  });
                  // 登录链接点击事件
                  const loginLink = document.getElementById('loginLink');
                  loginLink.addEventListener('click', () => {
                      // 实际应用中这里会跳转到登录页面
                  });
                  // 添加输入框聚焦效果
                  const inputElements = registrationForm.querySelectorAll('input, select');
                  inputElements.forEach(element => {
                      element.addEventListener('focus', () => {
                          element.parentElement.classList.add('scale-[1.01]');
                          element.parentElement.style.transition = 'transform 0.2s ease';
                      });

                      element.addEventListener('blur', () => {
                          element.parentElement.classList.remove('scale-[1.01]');
                      });
                  });
              });
    </script>
    <!-- [/JSMOD] d8e_表单交互逻辑 -- 包含密码显示/隐藏切换、表单验证、登录链接跳转和输入框聚焦效果等交互功能 -->
  </body>
</html>