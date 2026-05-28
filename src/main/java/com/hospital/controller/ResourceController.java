package com.hospital.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;

import javax.servlet.ServletContext;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;

@Controller
@RequestMapping
public class ResourceController {

    @GetMapping("/admin/{resourceName:.+}")
    public void getAdminResource(@PathVariable String resourceName, 
                           HttpServletRequest request, 
                           HttpServletResponse response) throws IOException {
        
        // 构建资源路径
        String resourcePath = "/WEB-INF/views/admin/" + resourceName;
        
        // 获取ServletContext
        ServletContext context = request.getServletContext();
        
        // 获取资源输入流
        InputStream inputStream = context.getResourceAsStream(resourcePath);
        
        if (inputStream != null) {
            // 设置内容类型
            String contentType = getContentType(resourceName);
            response.setContentType(contentType);
            response.setCharacterEncoding("UTF-8");
            
            // 写入响应
            OutputStream outputStream = response.getOutputStream();
            byte[] buffer = new byte[1024];
            int bytesRead;
            while ((bytesRead = inputStream.read(buffer)) != -1) {
                outputStream.write(buffer, 0, bytesRead);
            }
            outputStream.flush();
            inputStream.close();
        } else {
            response.setStatus(HttpServletResponse.SC_NOT_FOUND);
        }
    }
    
    @GetMapping("/doctor/{resourceName:.+}")
    public void getDoctorResource(@PathVariable String resourceName, 
                           HttpServletRequest request, 
                           HttpServletResponse response) throws IOException {
        
        // 构建资源路径
        String resourcePath = "/WEB-INF/views/doctor/" + resourceName;
        
        // 获取ServletContext
        ServletContext context = request.getServletContext();
        
        // 获取资源输入流
        InputStream inputStream = context.getResourceAsStream(resourcePath);
        
        if (inputStream != null) {
            // 设置内容类型
            String contentType = getContentType(resourceName);
            response.setContentType(contentType);
            response.setCharacterEncoding("UTF-8");
            
            // 写入响应
            OutputStream outputStream = response.getOutputStream();
            byte[] buffer = new byte[1024];
            int bytesRead;
            while ((bytesRead = inputStream.read(buffer)) != -1) {
                outputStream.write(buffer, 0, bytesRead);
            }
            outputStream.flush();
            inputStream.close();
        } else {
            response.setStatus(HttpServletResponse.SC_NOT_FOUND);
        }
    }
    
    @GetMapping("/patient/{resourceName:.+}")
    public void getPatientResource(@PathVariable String resourceName, 
                           HttpServletRequest request, 
                           HttpServletResponse response) throws IOException {
        
        // 构建资源路径
        String resourcePath = "/WEB-INF/views/patient/" + resourceName;
        
        // 获取ServletContext
        ServletContext context = request.getServletContext();
        
        // 获取资源输入流
        InputStream inputStream = context.getResourceAsStream(resourcePath);
        
        if (inputStream != null) {
            // 设置内容类型
            String contentType = getContentType(resourceName);
            response.setContentType(contentType);
            response.setCharacterEncoding("UTF-8");
            
            // 写入响应
            OutputStream outputStream = response.getOutputStream();
            byte[] buffer = new byte[1024];
            int bytesRead;
            while ((bytesRead = inputStream.read(buffer)) != -1) {
                outputStream.write(buffer, 0, bytesRead);
            }
            outputStream.flush();
            inputStream.close();
        } else {
            response.setStatus(HttpServletResponse.SC_NOT_FOUND);
        }
    }
    
    private String getContentType(String fileName) {
        if (fileName.endsWith(".css")) {
            return "text/css;charset=UTF-8";
        } else if (fileName.endsWith(".js")) {
            return "application/javascript;charset=UTF-8";
        } else if (fileName.endsWith(".jpg") || fileName.endsWith(".jpeg")) {
            return "image/jpeg";
        } else if (fileName.endsWith(".png")) {
            return "image/png";
        } else if (fileName.endsWith(".gif")) {
            return "image/gif";
        } else {
            return "text/plain;charset=UTF-8";
        }
    }
}