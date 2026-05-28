package com.hospital.pojo;

import lombok.Data;
import org.springframework.format.annotation.DateTimeFormat;

import java.time.LocalDateTime;

@Data
public class RegistrationRecord {
    private Integer id;
    private Integer patientId;
    private Integer doctorId;
    private Integer workdayId;
    private Integer serialNumber;
    private Integer state;
    private String orderNum;
    private String medicine;
    private String project;
    @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime createTime;
    @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime updateTime;
    private Integer fee;
    private String doctorName;
    private String OfficeName;
    private String roomName;
    private String patientName;
    private String patientGender;
    private String patientAge;
    private String patientPhone;
    @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime startWorktime;
    @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime endWorktime;
}
