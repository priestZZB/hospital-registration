package com.hospital.controller;

import com.hospital.pojo.ResultData;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import com.hospital.pojo.Patient;
import com.hospital.pojo.Response;
import com.hospital.service.HomePageService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Controller
public class HomePageController {
    private static final Logger logger = LoggerFactory.getLogger(HomePageController.class);

    private final HomePageService homePageService;

    @Autowired
    public HomePageController(HomePageService homePageService) {
        this.homePageService = homePageService;
    }

    @GetMapping("/")
    public String index() {
        return "redirect:/login";
    }

    @GetMapping("/login")
    public String loginPage() {
        return "login";
    }

    @PostMapping("/login")
    @ResponseBody
    public Response login(@RequestParam String account, @RequestParam String password, @RequestParam(required = false) String userType) {
        try {
            logger.info("User attempting to login with account: {}", account);
            ResultData data = homePageService.login(account, password);
            if (data.getTotal() > 0) {
                logger.info("Login successful for account: {}, type: {}", account, data.getType());
                return Response.success(data);
            } else {
                logger.warn("Login failed for account: {}", account);
                return Response.error("用户名或密码错误");
            }
        } catch (Exception e) {
            logger.error("Login error for account: {}", account, e);
            return Response.error("登录失败: " + e.getMessage());
        }
    }

    @PutMapping("/password")
    @ResponseBody
    public Response updatePassword(@RequestParam("account") String account, @RequestParam("password") String password) {
        try {
            logger.info("Updating password for account: {}", account);
            homePageService.updatePassword(account, password);
            logger.info("Password update successful for account: {}", account);
            return Response.success();
        } catch (Exception e) {
            logger.error("Password update failed for account: {}", account, e);
            return Response.error("密码修改失败: " + e.getMessage());
        }
    }

    @GetMapping("/register")
    public String registerPage() {
        return "register";
    }

    @PostMapping("/register")
    @ResponseBody
    public Response register(@RequestBody Patient patient) {
        try {
            logger.info("Registering new patient with account: {}", patient.getAccount());
            homePageService.register(patient);
            logger.info("Registration successful for account: {}", patient.getAccount());
            return Response.success();
        } catch (Exception e) {
            logger.error("Registration failed for account: {}", patient.getAccount(), e);
            String message = e.getMessage();
            int i = message.indexOf("Duplicate entry");
            String errorMessage = message.substring(i);
            String[] error = errorMessage.split(" ");
            return Response.error(error[2] + "已存在");
        }
    }

}