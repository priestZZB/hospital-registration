package com.hospital.mapper;

import com.hospital.pojo.Workday;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.time.LocalDateTime;
import java.util.List;

@Mapper
public interface WorkdayMapper {
    List<Workday> getWorkday(@Param("workday")Workday workday, @Param("begin")LocalDateTime begin, @Param("end")LocalDateTime end);

    void setPatientNum(@Param("workdayId") int workdayId, @Param("patientNum") int patientNum);

    void delete(int id);

    void insert(@Param("worktime") Workday worktime);

    void deleteByDoctorId(int doctorId);
}