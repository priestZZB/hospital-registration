package com.hospital.mapper;

import com.hospital.pojo.Patient;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.time.LocalDateTime;
import java.util.List;

@Mapper
public interface PatientMapper {
    Patient login(Patient patient);

    void insert(Patient patient);

    Patient selectByAccount(@Param("account") String account);
    
    List<Patient> getPatient(@Param("patient")Patient patient, @Param("begin")LocalDateTime begin, @Param("end")LocalDateTime end);
    
    void updatePatient(Patient patient);
}