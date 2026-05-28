package com.hospital.mapper;

import org.apache.ibatis.annotations.Mapper;
import com.hospital.pojo.Doctor;
import org.apache.ibatis.annotations.Param;

import java.time.LocalDateTime;
import java.util.List;

@Mapper
public interface DoctorMapper {

    // 登录
    Doctor login(Doctor doctor);

    //查询
    List<Doctor> getDoctor(@Param("doctor") Doctor doctor, @Param("begin") LocalDateTime begin, @Param("end") LocalDateTime end);

    void updateDoctor(Doctor doctor);

    void setOfficeId(int officeId);

    void setRoomId(int roomId);

    void insert(Doctor doctor);

    void delete(int doctorId);
}