package com.hospital.mapper;

import com.hospital.pojo.RegistrationRecord;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.springframework.web.bind.annotation.RequestParam;

import java.time.LocalDateTime;
import java.util.List;

@Mapper
public interface RegistrationRecordMapper {

    void insert(@Param("record") RegistrationRecord registrationRecord);

    void setStateById(@Param("registrationRecordId") int registrationRecordId, @Param("state") int state);

    void delectById(int registrationId);

    List<RegistrationRecord> getRecord(@Param("record")RegistrationRecord  record, @Param("begin")LocalDateTime begin, @Param("end")LocalDateTime end);

    void delectByDoctorId(int doctorId);

    void delectByWorktimeId(int worktimeId);

    void diagnosis(@Param("recordId") int recordId, @Param("medicine") String medicine,@Param("project") String project,@Param("updateTime")LocalDateTime updateTime);
}
