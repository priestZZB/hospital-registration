package com.hospital.service.impl;

import com.hospital.service.UploadService;
import com.hospital.utils.FtpFileStorageOperator;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
public class UploadServiceImpl implements UploadService {

    @Autowired
    private FtpFileStorageOperator ftpFileStorageOperator;

    @Override
    public String upload(MultipartFile file) throws Exception {
        if (!file.isEmpty()) {
            // 上传文件到FTP服务器
            return ftpFileStorageOperator.upload(file.getBytes(), file.getOriginalFilename());
        } else {
            return null;
        }
    }
}