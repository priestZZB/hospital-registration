package com.hospital.service.impl;

import com.hospital.exception.BusinessException;
import com.hospital.mapper.AdminMapper;
import com.hospital.mapper.DoctorMapper;
import com.hospital.mapper.PatientMapper;
import com.hospital.pojo.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.hospital.service.HomePageService;

import java.time.LocalDateTime;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Service
public class HomePageServiceImpl implements HomePageService {
    private static final Logger logger = LoggerFactory.getLogger(HomePageServiceImpl.class);

    @Autowired
    private AdminMapper adminMapper;
    @Autowired
    private DoctorMapper doctorMapper;
    @Autowired
    private PatientMapper patientMapper;

    @Override
    public ResultData login(String account, String password) {
        try {
            int length = account.length();
            User data;
            int type;
            long total = 1;
            switch (length) {
                case 4: {
                    Admin user = new Admin();
                    user.setAccount(account);
                    user.setPassword(password);
                    Admin admin = adminMapper.login(user);
                    if (admin != null) {
                        logger.info("Admin {} logged in at {}", admin.getName(), admin.getCreateTime());
                    }
                    data = admin;
                    type = 0;
                    StaticData.loginId = admin.getId();
                    break;
                }
                case 10: {
                    Doctor doctor = new Doctor();
                    doctor.setAccount(account);
                    doctor.setPassword(password);
                    data = doctorMapper.login(doctor);
                    StaticData.loginId = data.getId();
                    type = 1;
                    break;
                }
                case 18: {
                    Patient patient = new Patient();
                    patient.setAccount(account);
                    patient.setPassword(password);
                    data = patientMapper.login(patient);
                    StaticData.loginId = data.getId();
                    type = 2;
                    break;
                }
                default: {
                    data = null;
                    type = -1;
                    break;
                }
            }
            if (data == null) {
                total = 0;
            }
            return new ResultData(Long.valueOf(total), Integer.valueOf(type), data);
        } catch (Exception e) {
            logger.error("Login error for account: {}", account, e);
            return new ResultData(0L, -1, null);
        }
    }

    @Override
    public void register(Patient patient) {
        // 检查账号是否已存在
        Patient existingPatient = patientMapper.selectByAccount(patient.getAccount());
        if (existingPatient != null) {
            throw new BusinessException("该账号已被注册");
        }

        patient.setCreateTime(LocalDateTime.now());
        patient.setUpdateTime(LocalDateTime.now());
        patientMapper.insert(patient);
    }

    @Override
    public void updatePassword(String account, String password) {
        int length = account.length();
        switch (length) {
            case 4: {
                Admin user = new Admin();
                user.setAccount(account);
                Admin admin = adminMapper.login(user);
                if (admin != null) {
                    admin.setPassword(password);
                    admin.setUpdateTime(LocalDateTime.now());
                    adminMapper.update(admin);
                }else {
                    throw new BusinessException("用户不存在");
                }
                break;
            }
            case 10: {
                Doctor user = new Doctor();
                user.setAccount(account);
                Doctor doctor = doctorMapper.login(user);
                if (doctor != null) {
                    doctor.setPassword(password);
                    doctor.setUpdateTime(LocalDateTime.now());
                    doctorMapper.updateDoctor(doctor);
                }else {
                    throw new BusinessException("用户不存在");
                }
                break;
            }
            case 18:{
                Patient user = new Patient();
                user.setAccount(account);
                Patient patient = patientMapper.login(user);
                if (patient != null) {
                    patient.setPassword(password);
                    patient.setUpdateTime(LocalDateTime.now());
                    patientMapper.updatePatient(patient);
                }else {
                    throw new BusinessException("用户不存在");
                }
                break;
            }
        }
    }
}