<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8" />
    <meta content="width=device-width, initial-scale=1.0" name="viewport" />
    <title>医院统一身份认证系统</title>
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
                              secondary: '#36BFFA',
                              accent: '#0E42D2',
                              neutral: '#F5F7FA',
                              'neutral-dark': '#E5E6EB',
                              'text-primary': '#1D2129',
                              'text-secondary': '#4E5969',
                              'text-tertiary': '#86909C',
                          },
                          fontFamily: {
                              sans: ['Inter', 'system-ui', 'sans-serif'],
                          },
                          boxShadow: {
                              'card': '0 10px 30px -5px rgba(0, 0, 0, 0.1)',
                              'card-hover': '0 20px 40px -5px rgba(0, 0, 0, 0.15)',
                          }
                      },
                  }
              }
    </script>
    <style type="text/tailwindcss">
      @layer utilities {
          .content-auto {
              content-visibility: auto;
          }
          .bg-gradient-medical {
              background: linear-gradient(135deg, #165DFF 0%, #36BFFA 100%);
          }
          .text-shadow {
              text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          }
          .transition-custom {
              transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          }
      }
    </style>
  </head>
  <body class="min-h-screen bg-gray-50 font-sans text-text-primary antialiased">
    <!-- [MODULE] abc_主内容区域 -->
    <div class="relative min-h-screen">
      <!-- 背景图片 -->
      <div class="absolute inset-0 z-0">
        <img
          alt="医院背景"
          class="w-full h-full object-cover opacity-20"
          src="https://design.gemcoder.com/staticResource/echoAiSystemImages/fd8894bbc9f4eb239411dd61a4caf31e.png"
        />
      </div>
      <div
        class="relative z-10 flex items-center justify-center min-h-screen p-6"
      >
        <!-- 登录容器整体 -->
        <div
          class="w-full max-w-5xl mx-auto bg-white rounded-xl shadow-xl overflow-hidden flex flex-col md:flex-row"
        >
          <!-- [MODULE] d23_左侧背景区域 -->
          <div
            class="hidden md:flex md:w-1/2 bg-gradient-medical relative overflow-hidden"
          >
            <div
              class="absolute inset-0 bg-black/10 z-10"
              style="padding-right:34px;width:826px;height:587px"
            ></div>
            <img
              alt="医院环境"
              class="absolute inset-0 w-full h-full object-cover opacity-90"
              src="https://design.gemcoder.com/staticResource/echoAiSystemImages/167c84de17a5a90e5007e35a9f818c12.png"
            />
            <div
              class="relative z-20 flex flex-col justify-center items-center h-full px-12 text-white"
              style="width:384px;height:550px"
            >
              <h1
                class="text-[clamp(2rem,5vw,3.5rem)] font-bold mb-6 text-shadow text-center"
              >
                安和医院
              </h1>
              <p class="text-[clamp(1rem,2vw,1.25rem)] text-center max-w-md">
                致力于提供专业、高效、贴心的医疗服务，守护您和家人的健康
              </p>
            </div>
          </div>
          <!-- [/MODULE] d23_左侧背景区域 -- 展示医院形象和宣传信息 -->
          <!-- [MODULE] e5g_右侧登录区域 -->
          <div class="w-full p-8 md:p-10 flex-1 flex flex-col justify-center">
            <div class="w-full max-w-md">
              <!-- [MODULE] l8k_右侧区域:登录表单 -->
              <div class="space-y-8">
                <div class="text-center">
                  <h2
                    class="text-[clamp(1.5rem,3vw,2rem)] font-bold text-text-primary mb-2"
                  >
                    医院统一身份认证
                  </h2>
                  <p class="text-text-tertiary">请输入您的账号信息登录系统</p>
                </div>
                <form class="space-y-4" id="loginForm">
                  <div>
                    <label
                      class="block text-sm font-medium text-text-secondary mb-1"
                      for="account"
                    >
                      账号
                    </label>
                    <div class="relative">
                      <div
                        class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"
                      >
                        <i class="fas fa-user text-text-tertiary"> </i>
                      </div>
                      <input
                        class="w-full pl-10 pr-4 py-3 border border-neutral-dark rounded-lg focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-custom"
                        id="account"
                        name="account"
                        placeholder="请输入账号"
                        required
                        type="text"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      class="block text-sm font-medium text-text-secondary mb-1"
                      for="password"
                    >
                      密码
                    </label>
                    <div class="relative">
                      <div
                        class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"
                      >
                        <i class="fas fa-lock text-text-tertiary"> </i>
                      </div>
                      <input
                        class="w-full pl-10 pr-4 py-3 border border-neutral-dark rounded-lg focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-custom"
                        id="password"
                        name="password"
                        placeholder="请输入密码"
                        required
                        type="password"
                      />
                      <button
                        class="absolute inset-y-0 right-0 pr-3 flex items-center text-text-tertiary hover:text-primary transition-custom"
                        id="togglePassword"
                        type="button"
                      >
                        <i class="fas fa-eye-slash"> </i>
                      </button>
                    </div>
                  </div>
                  <div class="flex items-center justify-between">
                    <div class="flex items-center">
                      <input
                        class="h-4 w-4 text-primary focus:ring-primary border-neutral-dark rounded"
                        id="remember"
                        name="remember"
                        type="checkbox"
                      />
                      <label
                        class="ml-2 block text-sm text-text-secondary"
                        for="remember"
                      >
                        记住我
                      </label>
                    </div>
                    <div>
                      <a
                        class="text-sm text-primary hover:text-accent transition-custom"
                        href="javascript:void(0);"
                        id="forget-password"
                      >
                        忘记密码?
                      </a>
                    </div>
                  </div>
                  <button
                    class="w-full bg-primary hover:bg-accent text-white font-medium py-3 px-4 rounded-lg transition-custom shadow-lg hover:shadow-card-hover flex items-center justify-center"
                    type="submit"
                  >
                    <i class="fas fa-sign-in-alt mr-2"> </i>
                    登录
                  </button>
                </form>
                <div class="text-center text-text-secondary text-sm">
                  <span> 还没有账号? </span>
                  <a
                    class="text-primary hover:text-accent font-medium transition-custom"
                    href="${pageContext.request.contextPath}/register"
                  >
                    立即注册
                  </a>
                </div>
              </div>
              <!-- [/MODULE] l8k_右侧区域:登录表单 -- 包含登录标题、账号密码输入框、显示/隐藏密码按钮、登录按钮和注册链接 -->
              <!-- [MODULE] m5p_右侧区域:登录提示 -->
              <div class="mt-8 text-center text-text-tertiary text-sm">
                <div class="flex items-center justify-center mb-4">
                  <i class="fas fa-info-circle mr-2"> </i>
                  <span> 登录提示 </span>
                </div>
                <p>管理员/医生请使用工号登录，患者请使用身份证号登录</p>
              </div>
            </div>
            <!-- [/MODULE] m5p_右侧区域:登录提示 -- 包含登录账号规则说明 -->
            <!-- [MODULE] n6q_右侧区域:底部信息 -->
            <div class="mt-12 text-center text-text-tertiary text-xs">
              <p>© 2023 康泰医院 版权所有</p>
            </div>
            <!-- [/MODULE] n6q_右侧区域:底部信息 -- 包含版权信息 -->
          </div>
        </div>
        <!-- [/MODULE] e5g_右侧登录区域 -- 包含登录表单和相关信息 -->
      </div>
      <p
        class="mb-4 yt-editor"
        data-ytoriginindex="1"
        data-ytindex="0"
        data-ytparentvalue="extra-wfgf8w61r"
        style="opacity: 1; color: rgb(134, 144, 156); font-family: Inter, system-ui, sans-serif; font-size: 12px; font-weight: 400; font-style: normal; line-height: 16px; text-align: center; text-indent: 0px;"
      >
        服务支持：0898-12345678 | support@kangtaihospital.com
      </p>
      <p
        class="mb-2 yt-editor"
        data-ytparentvalue="extra-wfgf8w61r"
        data-ytoriginindex="0"
        data-ytindex="0"
        style="opacity: 1; color: rgb(134, 144, 156); font-family: Inter, system-ui, sans-serif; font-size: 12px; font-weight: 400; font-style: normal; line-height: 16px; text-align: center; text-indent: 0px;"
      >
        推荐浏览器：Chrome、Firefox、Edge最新版
      </p>
      <!-- [MODULE] z9t_页面底部信息 -->
      <div
        class="relative z-10 bg-white py-6 px-4 text-center text-text-tertiary text-xs"
        data-ytextravalue="extra-wfgf8w61r"
      ></div>
      <!-- [/MODULE] z9t_页面底部信息 -- 包含浏览器推荐、服务支持和版权信息 -->
      
      <!-- Modal对话框 -->
      <div id="modal" class="fixed inset-0 hidden z-50 bg-black bg-opacity-50 overflow-y-auto">
        <div class="flex items-center justify-center min-h-screen">
          <div class="relative bg-white rounded-xl shadow-card w-full max-w-md mx-4 my-8">
            <span class="absolute top-4 right-4 text-text-tertiary hover:text-text-primary cursor-pointer text-2xl close">&times;</span>
            <div class="p-6 pt-8" id="modal-body">
              <!-- Modal内容将通过JS动态加载 -->
            </div>
          </div>
        </div>
      </div>
      
      <!-- [JSMOD] p7r_登录表单交互 -->
      <script>
        document.addEventListener('DOMContentLoaded', () => {
            // 获取上下文路径
            const contextPath = '${pageContext.request.contextPath}';
            
            // 获取modal元素
            const modal = document.getElementById('modal');
            const closeBtn = document.querySelector('.close');
            
            // 密码显示/隐藏切换
            const togglePassword = document.getElementById('togglePassword');
            const passwordInput = document.getElementById('password');

            togglePassword.addEventListener('click', () => {
                // 切换密码可见性
                const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
                passwordInput.setAttribute('type', type);

                // 切换图标
                const icon = togglePassword.querySelector('i');
                if (type === 'password') {
                    icon.classList.remove('fa-eye');
                    icon.classList.add('fa-eye-slash');
                } else {
                    icon.classList.remove('fa-eye-slash');
                    icon.classList.add('fa-eye');
                }
            });

            // 登录表单提交处理
            const loginForm = document.getElementById('loginForm');

            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();

                const account = document.getElementById('account').value;
                const password = document.getElementById('password').value;
                const remember = document.getElementById('remember').checked;
                const loginButton = document.querySelector('button[type="submit"]');
                const originalButtonText = loginButton.innerHTML;

                // 简单的表单验证
                if (!account || !password) {
                    alert('请输入账号和密码');
                    return;
                }
                
                // 验证账号长度
                if (![4, 10, 18].includes(account.length)) {
                    alert('账号长度必须为4位、10位或18位');
                    return;
                }

                // 禁用按钮并显示加载状态
                loginButton.disabled = true;
                loginButton.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>登录中...';

                // 发送登录请求
                fetch(contextPath + '/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: 'account=' + encodeURIComponent(account) + '&password=' + encodeURIComponent(password) + '&remember=' + remember
                })
                    .then(response => {
                        if (!response.ok) {
                            throw new Error('网络响应错误');
                        }
                        return response.json();
                    })
                    .then(data => {
                        if (data.code === 200) {
                            alert('登录成功！');
                            
                            // 根据后端返回的用户类型跳转到不同页面
                            const userType = data.data ? data.data.type : null;
                            if (userType !== null) {
                                setTimeout(() => {
                                    if (userType === 2) {
                                        // 患者 (18位账号)
                                        window.location.href = contextPath + '/patient';
                                    } else if (userType === 1) {
                                        // 医生 (10位账号)
                                        window.location.href = contextPath + '/doctor';
                                    } else if (userType === 0) {
                                        // 管理员 (4位账号)
                                        window.location.href = contextPath + '/admin/dashboard';
                                    } else {
                                        alert('不支持的用户类型');
                                        loginButton.disabled = false;
                                        loginButton.innerHTML = originalButtonText;
                                    }
                                }, 1000);
                            } else {
                                alert('登录信息不完整');
                                loginButton.disabled = false;
                                loginButton.innerHTML = originalButtonText;
                            }
                        } else {
                            alert('登录失败: ' + data.message);
                            loginButton.disabled = false;
                            loginButton.innerHTML = originalButtonText;
                        }
                    })
                    .catch(error => {
                        console.error('Error:', error);
                        alert('登录请求失败，请稍后重试');
                        loginButton.disabled = false;
                        loginButton.innerHTML = originalButtonText;
                    });
            });

            // 注册链接点击事件已在HTML中通过href属性处理
            
            // 忘记密码功能
            document.getElementById("forget-password").addEventListener("click", function () {
                const modalBody = document.getElementById('modal-body');
                modalBody.innerHTML = `
                   <div class="form-container">
                    <h2 class="text-[clamp(1.25rem,2.5vw,1.5rem)] font-bold text-text-primary mb-6 text-center">重设密码</h2>
                    <div id="resetErrorMessage" class="hidden mb-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm"></div>
                    <div id="resetSuccessMessage" class="hidden mb-4 p-3 bg-green-50 text-green-700 rounded-lg text-sm"></div>
                    <form id="forget-password-form" class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium text-text-secondary mb-1" for="forget-password-account">账号</label>
                            <input 
                                class="w-full px-4 py-3 border border-neutral-dark rounded-lg focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-custom" 
                                type="text" 
                                id="forget-password-account" 
                                name="account" 
                                placeholder="请输入账号" 
                                required>
                            <div class="mt-1 text-xs text-text-tertiary">账号长度必须为4位(管理员)、10位(医生)或18位(患者)</div>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-text-secondary mb-1" for="forget-password-password">新密码</label>
                            <input 
                                class="w-full px-4 py-3 border border-neutral-dark rounded-lg focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-custom" 
                                type="password" 
                                id="forget-password-password" 
                                name="password" 
                                placeholder="请输入新密码" 
                                required>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-text-secondary mb-1" for="forget-password-password-again">确认密码</label>
                            <input 
                                class="w-full px-4 py-3 border border-neutral-dark rounded-lg focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-custom" 
                                type="password" 
                                id="forget-password-password-again" 
                                name="password-again" 
                                placeholder="请再次输入新密码" 
                                required>
                        </div>
                        <div class="pt-2">
                            <button 
                                type="submit" 
                                id="reset-password"
                                class="w-full bg-primary hover:bg-accent text-white font-medium py-3 px-4 rounded-lg transition-custom shadow-lg hover:shadow-card-hover">
                                重设密码
                            </button>
                        </div>
                    </form>
                </div>`;
                
                // 绑定表单提交事件
                document.getElementById("forget-password-form").addEventListener("submit", function (e) {
                    e.preventDefault();
                    const account = document.getElementById('forget-password-account').value;
                    const password = document.getElementById('forget-password-password').value;
                    const passwordAgain = document.getElementById('forget-password-password-again').value;
                    const resetButton = document.getElementById('reset-password');
                    const originalResetButtonText = resetButton.innerHTML;
                    const errorMessage = document.getElementById('resetErrorMessage');
                    const successMessage = document.getElementById('resetSuccessMessage');

                    // 清除之前的消息
                    errorMessage.classList.add('hidden');
                    successMessage.classList.add('hidden');

                    // 验证输入
                    if (!account || !password) {
                        errorMessage.textContent = '请填写完整的密码重置信息';
                        errorMessage.classList.remove('hidden');
                        return;
                    }
                    
                    // 验证账号长度
                    if (![4, 10, 18].includes(account.length)) {
                        errorMessage.textContent = '账号长度必须为4位、10位或18位';
                        errorMessage.classList.remove('hidden');
                        return;
                    }

                    // 验证密码一致性
                    if (password !== passwordAgain) {
                        errorMessage.textContent = '两次输入的密码不一致';
                        errorMessage.classList.remove('hidden');
                        return;
                    }
                    
                    // 禁用按钮并显示加载状态
                    resetButton.disabled = true;
                    resetButton.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>重设中...';

                    const data = {
                        account: account,
                        password: password
                    };
                    
                    fetch(contextPath + '/password', {
                        method: 'PUT',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: 'account=' + encodeURIComponent(account) + '&password=' + encodeURIComponent(password)
                    }).then(response => response.json())
                        .then(data => {
                            if (data.code === 200) {
                                successMessage.textContent = '密码重设成功';
                                successMessage.classList.remove('hidden');
                                
                                // 2秒后自动关闭modal
                                setTimeout(() => {
                                    modal.classList.add('hidden');
                                }, 2000);
                            } else {
                                errorMessage.textContent = '密码重设失败: ' + data.message;
                                errorMessage.classList.remove('hidden');
                                resetButton.disabled = false;
                                resetButton.innerHTML = '重设密码';
                            }
                        })
                        .catch(error => {
                            console.error('Error:', error);
                            errorMessage.textContent = '密码重设失败，请稍后重试';
                            errorMessage.classList.remove('hidden');
                            resetButton.disabled = false;
                            resetButton.innerHTML = '重设密码';
                        });
                });

                modal.classList.remove('hidden');
            });
            
            // 关闭modal功能
            if (closeBtn) {
                closeBtn.onclick = function() {
                    modal.classList.add('hidden');
                }
            }
            
            // 点击modal外部区域关闭modal
            modal.addEventListener('click', function(event) {
                if (event.target === modal) {
                    modal.classList.add('hidden');
                }
            });
            
            // 添加输入框聚焦效果
            const inputElements = document.querySelectorAll('input');
            inputElements.forEach(input => {
                input.addEventListener('focus', () => {
                    input.parentElement.classList.add('scale-[1.02]');
                    input.parentElement.style.transition = 'transform 0.2s ease';
                });

                input.addEventListener('blur', () => {
                    input.parentElement.classList.remove('scale-[1.02]');
                });
            });
        });
      </script>
      <!-- [/JSMOD] p7r_登录表单交互 -- 处理密码显示/隐藏、表单提交、注册链接跳转和输入框交互效果 -->
    </div>
  </body>
</html>