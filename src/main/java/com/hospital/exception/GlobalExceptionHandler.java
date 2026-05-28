package com.hospital.exception;

import com.hospital.pojo.Response;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseBody;

import javax.servlet.http.HttpServletRequest;

@ControllerAdvice
public class GlobalExceptionHandler {
    private static final Logger logger = LoggerFactory.getLogger(GlobalExceptionHandler.class);

    @ExceptionHandler(BusinessException.class)
    @ResponseBody
    public Response handleBusinessException(BusinessException e) {
        logger.warn("Business exception: {}", e.getMessage());
        return Response.error(e.getMessage());
    }

    @ExceptionHandler(Exception.class)
    @ResponseBody
    public Response handleException(Exception e, HttpServletRequest request) {
        logger.error("System exception in request: {} {}", request.getMethod(), request.getRequestURI(), e);
        return Response.error("系统异常，请联系管理员");
    }
}