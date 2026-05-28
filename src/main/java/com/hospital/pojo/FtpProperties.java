package com.hospital.pojo;

import lombok.Data;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

@Data
@Component
public class FtpProperties {
    @Value("${ftp.server.host}")
    private String host;
    
    @Value("${ftp.server.port}")
    private int port;
    
    @Value("${ftp.server.username}")
    private String username;
    
    @Value("${ftp.server.password}")
    private String password;
    
    @Value("${ftp.server.base-path}")
    private String basePath;
    
    @Value("${ftp.server.passive-mode}")
    private boolean passiveMode;
}