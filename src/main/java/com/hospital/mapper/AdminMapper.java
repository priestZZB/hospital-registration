package com.hospital.mapper;

import com.hospital.pojo.Admin;
import com.hospital.pojo.AdminLog;
import com.hospital.pojo.Doctor;
import com.hospital.pojo.Office;
import com.hospital.pojo.Room;
import com.hospital.pojo.Workday;
import com.hospital.pojo.Apply;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface AdminMapper {
    Admin login(Admin admin);

    void log(AdminLog adminLog);

    List<AdminLog> getLog(int adminId);

    void update(Admin admin);
}