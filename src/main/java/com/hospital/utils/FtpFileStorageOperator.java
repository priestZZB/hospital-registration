package com.hospital.utils;

import com.hospital.pojo.FtpProperties;
import org.apache.commons.net.ftp.FTP;
import org.apache.commons.net.ftp.FTPClient;
import org.apache.commons.net.ftp.FTPReply;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.UUID;

@Component
public class FtpFileStorageOperator {

    private final FtpProperties ftpProperties;

    @Autowired
    public FtpFileStorageOperator(FtpProperties ftpProperties) {
        this.ftpProperties = ftpProperties;
    }

    public String upload(byte[] content, String originalFilename) throws IOException {
        FTPClient ftpClient = new FTPClient();
        try {
            // 连接FTP服务器
            ftpClient.connect(ftpProperties.getHost(), ftpProperties.getPort());
            
            // 登录
            ftpClient.login(ftpProperties.getUsername(), ftpProperties.getPassword());
            
            // 设置文件类型为二进制
            ftpClient.setFileType(FTP.BINARY_FILE_TYPE);
            
            // 设置被动模式（如果需要）
            if (ftpProperties.isPassiveMode()) {
                ftpClient.enterLocalPassiveMode();
            }
            
            // 检查连接是否成功
            int reply = ftpClient.getReplyCode();
            if (!FTPReply.isPositiveCompletion(reply)) {
                ftpClient.disconnect();
                throw new IOException("无法连接到FTP服务器: " + reply);
            }
            
            // 使用基础路径，不创建年/月目录
            String remoteBasePath = ftpProperties.getBasePath();
            if (!remoteBasePath.endsWith("/")) {
                remoteBasePath += "/";
            }
            
            String remoteDir = remoteBasePath;
            
            // 切换到目标目录
            ftpClient.changeWorkingDirectory(remoteDir);
            
            // 生成基于时间戳的文件名（精确到秒）
            String fileExtension = "";
            if (originalFilename != null && originalFilename.lastIndexOf(".") != -1) {
                fileExtension = originalFilename.substring(originalFilename.lastIndexOf("."));
            }
            
            // 获取当前时间并格式化到秒
            String timestamp = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMddHHmmss"));
            // 添加随机数避免重复
            String randomPart = String.valueOf((int) (Math.random() * 1000));
            String newFileName = timestamp + "_" + randomPart + fileExtension;
            
            // 上传文件
            try (InputStream inputStream = new ByteArrayInputStream(content)) {
                boolean success = ftpClient.storeFile(newFileName, inputStream);
                if (!success) {
                    throw new IOException("文件上传失败");
                }
            }
            
            // 返回文件访问URL
            String serverAddress = ftpProperties.getHost();
            // 如果是本地测试，可能需要替换为公网IP
            return String.format("http://%s/data/uploads/%s", serverAddress, newFileName);
            
        } finally {
            // 断开连接
            try {
                if (ftpClient.isConnected()) {
                    ftpClient.logout();
                    ftpClient.disconnect();
                }
            } catch (IOException ex) {
                // 忽略断开连接时的异常
            }
        }
    }
}