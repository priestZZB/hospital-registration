package com.hospital.service.impl;

import com.github.pagehelper.Page;
import com.github.pagehelper.PageHelper;
import com.hospital.mapper.DoctorMapper;
import com.hospital.pojo.Doctor;
import com.hospital.pojo.Query;
import com.hospital.pojo.ResultData;
import com.hospital.service.DoctorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class DoctorServiceImpl implements DoctorService {

    @Autowired
    private DoctorMapper doctorMapper;


    @Override
    public ResultData getDoctor(Query query) {
        PageHelper.startPage(query.getPage(),query.getSize());
        List<Doctor> doctorList = doctorMapper.getDoctor((Doctor)query.getQuery(),query.getBegin(),query.getEnd());
        Page<Doctor> list = (Page<Doctor>) doctorList;
        //返回结果
        return new ResultData(list.getTotal(),1,list.getResult());
    }

    @Override
    public void updateDoctor(Doctor doctor) {
        //更改医生信息
        System.out.println("Updating doctor: " + doctor.getId());
        System.out.println("Name: " + doctor.getName());
        System.out.println("Gender: " + doctor.getGender());
        System.out.println("Age: " + doctor.getAge());
        System.out.println("Office ID: " + doctor.getOfficeId());
        System.out.println("Room ID: " + doctor.getRoomId());
        System.out.println("Career: " + doctor.getCareer());
        System.out.println("Description: " + doctor.getDescription());
        System.out.println("Office Name: " + doctor.getOfficeName());
        System.out.println("Room Name: " + doctor.getRoomName());
        
        doctor.setUpdateTime(LocalDateTime.now());
        System.out.println("Update time: " + doctor.getUpdateTime());
        
        // 检查必填字段
        if(doctor.getName() == null || doctor.getName().trim().isEmpty()) {
            throw new IllegalArgumentException("医生姓名不能为空");
        }
        if(doctor.getGender() == null) {
            throw new IllegalArgumentException("医生性别不能为空");
        }
        if(doctor.getAge() == null) {
            throw new IllegalArgumentException("医生年龄不能为空");
        }
        if(doctor.getOfficeId() == null) {
            throw new IllegalArgumentException("科室不能为空");
        }
        if(doctor.getRoomId() == null) {
            throw new IllegalArgumentException("诊室不能为空");
        }
        if(doctor.getCareer() == null) {
            throw new IllegalArgumentException("职称不能为空");
        }
        
        // 确保description字段不为null
        if (doctor.getDescription() == null) {
            doctor.setDescription("");
        }
        
        doctorMapper.updateDoctor(doctor);
        System.out.println("Doctor update completed");
    }

    @Override
    public void addDoctor(Doctor doctor) {
        doctor.setCreateTime(LocalDateTime.now());
        doctor.setUpdateTime(LocalDateTime.now());
        doctorMapper.insert(doctor);
    }

    @Override
    public void deleteDoctor(int doctorId) {
        doctorMapper.delete(doctorId);
    }
}